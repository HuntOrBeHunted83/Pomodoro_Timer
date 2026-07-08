# Study Timer

Study Timer is a Chrome extension that helps users stay focused by blocking distractions during study sessions.

## Why I Made This

I made this extension to help me study for my exams by preventing browsing and other distractions.

## Main Goals

- Create a distraction-free study space.
- Prevent browsing as much as possible.


### User Experience

1. The user opens the extension popup. 
2. The user chooses how long to study and clicks the **Start** button.
3. All Chrome windows and tabs are closed, and a new tab opens with a timer showing how long the user has left to study.
4. During the study session, the user cannot browse or open new tabs. They can only view the timer to see how much time is left.
5. If the user opens a new tab or tries to change the URL, the action is blocked.
6. After the study session ends, the user can access Chrome normally again.

## Popup Screen

![Extension Popup](popupExtensionImage.png)

## Output Screen

![Timer Image](timerImage.png)

## Features

- Custom study sessions.
- Study sessions saved to local storage.
- The timer persists even after a window or tab is closed, or after the browser is restarted.
- Automatically closes new tabs to prevent distractions.
- Prevents URL changes to further reduce distractions.

## Purpose

This extension is designed to help users focus better, reduce procrastination, and complete tasks.

## Installation

1. Open the extension popup.
2. Set your study time and break time.
3. Click **Start**.
4. Work until the timer ends.
5. Use the break time to rest before starting the next session.

## Project Idea

This project is useful for students and anyone who wants a simple way to stay focused while working on long tasks.

## Getting It Running

Tab Rot is not published in the Chrome Web Store yet, so you need to load it manually:

1. Open `chrome://extensions` or `brave://extensions` in Brave.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `Study-Session` folder.
4. Any Chromium-based browser, such as Chrome, Brave, or Edge, can load the extension this way.