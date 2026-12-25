# Etch-a-Sketch

[![CI](https://github.com/denizsev/Etch-a-Sketch/actions/workflows/ci.yml/badge.svg)](https://github.com/denizsev/Etch-a-Sketch/actions/workflows/ci.yml)

A sketch pad in the browser: move the mouse (or drag a finger) over the grid to draw.

**[Open the live app →](https://denizsev.github.io/Etch-a-Sketch/)**

![Etch-a-Sketch demo](docs/demo.gif)

## Features

- Grid from 1 × 1 to 100 × 100 with a slider; starts at 16 × 16
- Three colour modes: black, rainbow (random hue per square) and shade (each pass adds 10% black)
- "Shake" button clears the board
- Works with mouse, touch and pen through pointer events
- The board stays square at every screen size (CSS grid + `aspect-ratio`)

## How it works

The grid is a CSS grid with `--size` columns. Each square is a `div`; a single listener on the container paints the square under the pointer (event delegation), so a 100 × 100 grid does not need 10,000 listeners.

## Run locally

Open `index.html` in a browser.

Built as part of [The Odin Project](https://www.theodinproject.com/lessons/foundations-etch-a-sketch).

## License

[MIT](LICENSE)
