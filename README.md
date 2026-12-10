# Oshy HUD

A lightweight, clean status HUD for ESX-based FiveM servers. It displays the player's health, armor, and sprint stamina in a compact NUI overlay.

## Features

- Health, armor, and stamina indicators
- Automatically hides while the pause menu is open
- Toggleable with `/hud`
- Lightweight and easy to customize
- English interface

## Requirements

- FiveM
- ESX Legacy or another compatible ESX distribution

## Installation

1. Download or clone this repository.
2. Place the `oshy-hud` folder inside your server's `resources` directory.
3. Add the following to `server.cfg`:

```cfg
ensure es_extended
ensure oshy-hud
```

4. Restart the server or start the resource:

```cfg
restart oshy-hud
```

## Usage

The HUD appears automatically after the resource starts.

Use `/hud` in-game to show or hide the HUD.

## Customization

The UI files are located in the `html` directory:

- `html/index.html` — HUD structure
- `html/style.css` — Colors and appearance
- `html/app.js` — NUI value updates

## Project Structure

```text
oshy-hud/
├── client.lua
├── fxmanifest.lua
├── README.md
└── html/
    ├── index.html
    ├── style.css
    └── app.js
```


Coded by Oshy

## License

No license has been specified for this project.
