# Polycraft (1.0.0.25) — Local Revival & Preservation

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![AngularJS](https://img.shields.io/badge/AngularJS-E23237?style=for-the-badge&logo=angular&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)

A local, playable revival of **Polycraft**, a 3D HTML5/WebGL action tower defense and base-building game originally developed by **Wonderstruck** on the [**Turbulenz** engine](https://github.com/turbulenz/turbulenz_engine) (formerly available on the Chrome Web Store and `ga.me`).

## About the Game

In Polycraft, you wash ashore on a mysterious island and team up with friendly Wildlings to gather resources, build and upgrade defenses, craft towers and walls, and fight off waves of hostile Ferals. It blends real-time third-person arcade combat with strategic base building and resource management directly in the browser.

## Why This Project Exists

When the original Polycraft servers shut down, the game became unplayable. The game was also available on Chrome Web Store before it was removed by chrome. This project preserves and revives **Polycraft 1.0.0.25** so fans and newcomers can still experience the game locally in a modern web browser—complete with a lightweight local server that replaces the original backend save endpoints with a local `save.json` file.

## Starting the Game

Requires **Node.js**.

Run the following command in the project folder:

```
node server.js
```

The server starts at `http://localhost:8765` and opens the game automatically in your default browser (macOS and Windows).

> **Pro tip:** You can also double-click the launch script for your OS instead of using the terminal:
> - **macOS:** `Start Polycraft.command` (or run `./"Start Polycraft.command"`)
> - **Windows:** `Start Polycraft.bat`

> **Note:** Support for running the local server via **Python**, **Java**, and **.NET** (as alternatives to Node.js) is currently being worked on.

## Stopping & Saving

Press `Ctrl + C` in the terminal to stop the server. Your progress is automatically saved locally to `save.json` (with a browser `localStorage` fallback).

## TODO

- [ ] Add **Python**, **Java**, and **.NET** server alternatives so the game can be run without Node.js
- [ ] Publish a GitHub Release for easy download
- [ ] Fix the top-left fullscreen button on mouse click (`F` key works as a workaround)
- [ ] Clean up dead external links on the start screen
- [ ] Improve local save handling (add an in-game **Reset Game** button, handle empty `save.json` files cleanly, and prevent browser `localStorage` from overriding a reset save)
- [ ] Improve handling when multiple game instances are running at the same time

## Disclaimer

This project is an unofficial preservation and revival effort for a discontinued game. I do **not** own or claim any rights to the game's assets, artwork, audio, trademarks, or original code—all copyrights and intellectual property belong to their respective original creators and rights holders (Wonderstruck / Turbulenz).

This repository is intended strictly for non-commercial, educational, and archival purposes. If you are a rights holder and would like any content removed or modified, please open an issue or contact me directly and it will be addressed promptly.
