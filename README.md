# Polycraft (1.0.0.25)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![AngularJS](https://img.shields.io/badge/AngularJS-E23237?style=for-the-badge&logo=angular&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)

A playable, locally hosted revival of **Polycraft**, a 3D HTML5/WebGL action tower-defense and base-building game originally developed by **Wonderstruck** using the [**Turbulenz** engine](https://github.com/turbulenz/turbulenz_engine). The original release was previously available through the Chrome Web Store and `ga.me`.

## About the Game

In Polycraft, you wash ashore on a mysterious island and team up with friendly Wildlings to gather resources, build and upgrade defenses, craft towers and walls, and fight off waves of hostile Ferals. It blends real-time third-person arcade combat with strategic base building and resource management directly in the browser.

## Why This Project Exists

After the original Polycraft servers shut down, the game became unavailable. This project preserves and revives **Polycraft 1.0.0.25** so fans and newcomers can still experience the game locally in a modern web browser, complete with a lightweight local server that replaces the original backend save endpoints with a local `save.json` file.

## Starting the Game

Choose either **Node.js** or **Python 3**.

### Start from the terminal

Open a terminal in the project folder, then run one of:

**Node.js**

```bash
node server.js
```

**Python 3**

```bash
python3 server.py
```

On Windows, run `py -3 server.py` instead.

Either server starts at `http://localhost:8765` and opens the game automatically in your default browser.

### Start with a launch script

- **macOS:** Double-click `Start Polycraft.command`, or run `./"Start Polycraft.command"`.
- **Windows:** Double-click `Start Polycraft.bat`.

The launch scripts use Node.js when it is installed; otherwise, they fall back to Python 3 (`python3` on macOS, `py -3` on Windows). To choose a server explicitly, start it from the terminal with one of the commands above.

## Stopping & Saving

Press `Ctrl+C` in the terminal to stop the server. Progress is saved to `save.json`, with browser `localStorage` used as a fallback.

## TODO

- [ ] Add **Java** and **.NET** server alternatives so the game can be run without Node.js/Python
- [ ] Publish a GitHub Release for easy download
- [ ] Fix the top-left fullscreen button on mouse click (`F` key works as a workaround)
- [ ] Fix `esc` button.
- [ ] Clean up dead external links on the start screen
- [ ] Improve local save handling (handle empty `save.json` files cleanly, and prevent browser `localStorage` from overriding saves)
- [ ] Improve handling when multiple game instances are running at the same time

## Disclaimer

This is an unofficial preservation and revival project for a discontinued game. I do **not** own or claim rights to the game's assets, artwork, audio, trademarks, or original code. All copyrights and intellectual property remain with the respective original creators and rights holders, including Wonderstruck and Turbulenz.

This repository is intended solely for non-commercial, educational, and archival use. If you hold rights to any included content and would like it removed or modified, please open an issue or contact me directly.
