# PARADOX — Limited Undo Puzzle (G0519)

A responsive 2D HTML5 Canvas puzzle game built with vanilla JavaScript.

## Game objective
Push the glowing energy core onto the target tile. Plan each move carefully: each room gives you a fixed number of rewinds.

## Levels
- **Level 1 — The First Room:** A low-hazard training room with 3 rewinds.
- **Level 2 — Shifting Reality:** A shifting barrier, hazard tile, 2 rewinds and a 75-second countdown.

## Controls
- Laptop: Arrow keys or WASD.
- Undo: Z, Backspace, or the UNDO button.
- Mobile: On-screen directional pad or swipe on the board.
- Restart: RESTART button.

## Run locally
Open the folder in VS Code and use the Live Server extension, or run any static server from the project root. The app uses native ES modules and needs to be served over HTTP.

## Deploy
GitHub Pages is configured through the workflow in `.github/workflows/deploy.yml`. Push to `main` to publish.

## Stack
HTML5, CSS3, JavaScript ES modules, Canvas 2D. No build step or external game engine required.