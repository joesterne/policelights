# policelights
You know the effect in GTA6? Now you have have it ANYWHERE.

## Pursuit Light Simulator

An original red and blue pursuit-light effect for the browser. Use **Menu** to show or hide the controls and adjust brightness, light size, flash rate, and pattern. The preview opens paused. Press **Start lights** or **Space** to play and pause. The expand button opens fullscreen. Settings are saved locally.

Enable **Lights together** to move both lights inward so they sit next to each other. Enable **Mouse selects side** to flash only the side under the pointer. The left half selects red and the right half selects blue. You can use both switches together, including in fullscreen.

## Run from source

From the project directory, run:

```sh
python3 -m http.server 3000
```

Open http://localhost:3000. The project uses plain HTML, CSS, and JavaScript with no build step or third-party runtime dependencies.

## Install the desktop app

Download the installer for your platform from [GitHub Releases](https://github.com/joesterne/policelights/releases).

- **Windows (64-bit)** — Run the `.exe` installer and open Pursuit from the Start menu.
- **macOS** — Open the `.dmg` for Apple Silicon (`arm64`) or Intel (`x64`), then drag Pursuit to Applications.

The desktop app works offline. The Windows build is unsigned, and the Mac build is not notarized. Windows SmartScreen or macOS Gatekeeper may require manual approval.

To build locally, run `npm ci` and then `npm run dist` on your target operating system. Use `npm start` to run the desktop app from source.

## Install from a browser

Open the app over HTTPS or localhost in Chrome or Edge. Click **Install app**, or use the browser's install menu. On macOS Sonoma and later, Safari also supports **File → Add to Dock**. Pursuit opens in its own window. Once the first online load finishes caching the app, it can run offline.

## Publish with GitHub Pages

Put the contents of this directory at the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select your main branch and **/(root)**. Share the Pages URL once the deployment finishes. The app uses relative URLs and works under a GitHub Pages repository path.

When updating the app, increment the cache version in `sw.js` and keep the stylesheet and script versions in `index.html` and `sw.js` in sync. The latest page loads on refresh when online.

## Flashing lights

This app is a visual effect. It starts paused and pauses when its tab becomes hidden. Avoid starting it if flashing lights cause discomfort.
