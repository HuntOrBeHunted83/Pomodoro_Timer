document.addEventListener("DOMContentLoaded", () => {
    const studyTime = document.getElementById("studyTime");
    const activeButton = document.getElementById('activate');


    const port = chrome.runtime.connect({ name: "sendVariableValues" }); 

    function sendMessage() {
        console.log(
        studyTime.value,
        );

        port.postMessage({
        studyTime: studyTime.value,
        
        });
        console.log("message posted")
    }


    activeButton.addEventListener('click', sendMessage)




})