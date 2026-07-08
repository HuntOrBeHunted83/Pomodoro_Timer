const STUDY_TIME_START = "STUDY_TIME_START"
const STUDY_TIME_INTERVAL = "STUDY_TIME_INTERVAL"
const STUDY_TIME_TAB_ID = "STUDY_TIME_TAB_ID"

let activeStudyTabId = null
let isOpeningStudyTab = false
let isHandlingStartup = false
let startupPromise = null

async function isStudyTimeSet() {
  let studyTimeInterval = await getStorageLocal(STUDY_TIME_INTERVAL)
  let studyTimeStart = await getStorageLocal(STUDY_TIME_START)

  if (!studyTimeInterval) return false
  if (!studyTimeStart) return false

  let currentTime = Date.now()
  if (Number(currentTime) > Number(studyTimeInterval) + Number(studyTimeStart)) {
    await removeStorageLocal(STUDY_TIME_INTERVAL)
    await removeStorageLocal(STUDY_TIME_START)
    await removeStorageLocal(STUDY_TIME_TAB_ID)
    activeStudyTabId = null
    return false
  } else {
    return true
  }
}

async function setStudyTime(studyTimeInterval) {
  await setStorageLocal({ [STUDY_TIME_INTERVAL]: studyTimeInterval })
  await setStorageLocal({ [STUDY_TIME_START]: Date.now() })
}

async function setStorageLocal(items) {
  try {
    await chrome.storage.local.set(items)
  } catch (error) {
    console.error("Failed to save data to local storage:", error, chrome.runtime.lastError)
  }
}

async function getStorageLocal(key) {
  try {
    let values = await chrome.storage.local.get(key)
    if (values && key in values) {
      return values[key]
    }
    return null
  } catch (error) {
    console.error("Failed to get data from local storage:", error, chrome.runtime.lastError)
    return null
  }
}

async function removeStorageLocal(items) {
  try {
    await chrome.storage.local.remove(items)
  } catch (error) {
    console.error("Failed to remove data to local storage:", error)
  }
}

async function performStudyTimeAction() {
  if (await isStudyTimeSet()) {
    await createStudyTab()
    await closeAllTabs()
  }
}

async function closeAllTabs() {
  let studyTimeTabId = activeStudyTabId ?? await getStorageLocal(STUDY_TIME_TAB_ID)
  let tabs = await chrome.tabs.query({})

  const removals = tabs
    .filter((tab) => tab && tab.id !== undefined && String(tab.id) !== String(studyTimeTabId))
    .map((tab) => chrome.tabs.remove(tab.id).catch(() => {}))

  await Promise.all(removals)
}

async function getStudyUrl() {
  let studyTimeInterval = await getStorageLocal(STUDY_TIME_INTERVAL)
  let studyTimeStart = await getStorageLocal(STUDY_TIME_START)
  let endTime = Number(studyTimeInterval) + Number(studyTimeStart)
  return chrome.runtime.getURL("timer.html") + "?end=" + endTime
}

async function createStudyTab() {
  isOpeningStudyTab = true
  try {
    let studyUrl = await getStudyUrl()

    let tab = await chrome.tabs.create({
      url: studyUrl,
      active: true,
      pinned: false
    })

    activeStudyTabId = tab.id
    await setStorageLocal({ [STUDY_TIME_TAB_ID]: tab.id })
  } finally {
    isOpeningStudyTab = false
  }
}

chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return
  if (!(await isStudyTimeSet())) return

  let studyTimeTabId = activeStudyTabId ?? await getStorageLocal(STUDY_TIME_TAB_ID)
  if (String(details.tabId) !== String(studyTimeTabId)) return

  let extensionOrigin = chrome.runtime.getURL("")
  if (!details.url.startsWith(extensionOrigin)) {
    try {
      let lockedUrl = await getStudyUrl()
      await chrome.tabs.update(details.tabId, { url: lockedUrl })
    } catch (error) {
      console.error("Failed to redirect study tab back to timer:", error)
    }
  }
})

chrome.tabs.onCreated.addListener(async (tab) => {
  if (isOpeningStudyTab) return

  if (isHandlingStartup && startupPromise) {
    await startupPromise
  }

  let studyTimeTabId = activeStudyTabId ?? await getStorageLocal(STUDY_TIME_TAB_ID)

  if (studyTimeTabId && String(studyTimeTabId) !== String(tab.id)) {
    if (await isStudyTimeSet()) {
      await closeAllTabs()
    }
  }
})

chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== "sendVariableValues") return

  port.onMessage.addListener(async (msg) => {
    let studyTimeInterval = Number(msg.studyTime)
    await setStudyTime(studyTimeInterval)
    await performStudyTimeAction()
  })
})

chrome.runtime.onStartup.addListener(async () => {
  isHandlingStartup = true
  startupPromise = performStudyTimeAction()
  try {
    await startupPromise
  } finally {
    isHandlingStartup = false
  }
})