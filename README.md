# Windows 12 — Concept Edition

An independent, unofficial concept of a future Windows desktop, built entirely with vanilla HTML, CSS, and JavaScript. No frameworks and no build step — just open it in a browser.

## Disclaimer

This is a fan-made design concept. It is not affiliated with, endorsed by, or associated with Microsoft Corporation. "Windows" is a trademark of Microsoft Corporation, and the name "Windows 12" is used here only as a fictional title for this concept. The project is intended for personal, non-commercial, educational, and portfolio use only. See [LICENSE.txt](LICENSE.txt) for the full terms.

## Features

- Boot, welcome, and sign-in flow with a clear concept notice
- Glassy, Fluent-style interface with both light and dark themes
- Eight accent colors and six wallpapers, applied live from Settings
- Full window manager: drag, resize, minimize, maximize, and snap layouts
- Snap Assist to fill the opposite half of the screen
- Virtual desktops in Task View
- Command palette for launching apps and running quick actions
- Always-on, draggable desktop widgets (clock, weather, calendar)
- Quick settings, a notification center, and a searchable Start menu
- Built-in apps: a working browser, File Explorer, Settings, Calculator, Notepad, Copilot, Photos, Store, and Recycle Bin

## Built-in browser

The browser loads real websites inside the window. Many large sites (Google, YouTube, GitHub, and most social networks) block being embedded in other pages for security reasons; when that happens, the browser detects it and gives you a one-click button to open the site in a real tab instead. Sites such as Wikipedia, Bing, and MDN display directly inside the window.

## Running it

Open `index.html` in any modern browser. That is all that is required.

For the smoothest experience, you can also serve the folder over a local web server:

```
# Python
python -m http.server 8000

# or Node
npx serve
```

Then open http://localhost:8000 in your browser.

## Keyboard shortcuts

- `Ctrl` + `K` — open the command palette
- `Alt` + `Tab` — open Task View
- `Win` — open the Start menu
- `Esc` — close the active menu or overlay

## Project structure

```
windows12-concept/
├── index.html     Markup and application shell
├── styles.css     Styling, themes, and animations
├── app.js         Window manager, apps, and interactions
└── LICENSE.txt    License and legal disclaimer
```

## Tech

Plain HTML, CSS, and JavaScript (ES6+). No frameworks, libraries, or build tools. The only external resource is the Manrope web font; the interface falls back to system fonts if it is unavailable, so it still runs fully offline.

## License

Copyright (c) 2026 Indraneel Mandal. All Rights Reserved.

Released under a proprietary license for personal, non-commercial use. See [LICENSE.txt](LICENSE.txt) for the complete terms and disclaimer.

## Author

Indraneel Mandal
