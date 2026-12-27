# policelights
You know the effect in GTA6? Now you can have it anywhere.

Pursuit Light Simulator brings a customizable red and blue pursuit-light effect to your desktop or browser.

## Download the standalone app

Pursuit works offline after installation.

| Platform | Installer |
| --- | --- |
| Windows (64-bit) | [Download the Windows installer (.exe)](https://github.com/joesterne/policelights/releases/download/v1.0.0/Pursuit-1.0.0-win-x64.exe) |
| Mac with Apple Silicon | [Download the Apple Silicon disk image (.dmg)](https://github.com/joesterne/policelights/releases/download/v1.0.0/Pursuit-1.0.0-mac-arm64.dmg) |
| Mac with Intel | [Download the Intel disk image (.dmg)](https://github.com/joesterne/policelights/releases/download/v1.0.0/Pursuit-1.0.0-mac-x64.dmg) |

- **Windows** — Run the installer, then open Pursuit from the Start menu.
- **Mac** — Open the disk image, then drag Pursuit into Applications. To identify your Mac, open **Apple menu → About This Mac** and check whether it lists an Apple chip or an Intel processor.

Windows SmartScreen or macOS Gatekeeper may ask for approval on first launch. The Windows installer is unsigned, and the Mac app is not notarized. See [GitHub Releases](https://github.com/joesterne/policelights/releases) for all versions.

## Use Pursuit

Use **Menu** to show or hide the controls and adjust brightness, light size, flash rate, and pattern. The preview opens paused. Press **Start lights** or **Space** to play and pause. The expand button opens fullscreen. Settings are saved locally.

Enable **Lights together** to move both lights inward so they sit next to each other. Enable **Mouse selects side** to flash only the side under the pointer. The left half selects red and the right half selects blue. You can use both switches together, including in fullscreen.

## Run in a local browser

Start a local server from the project directory.

```sh
python3 -m http.server 3000
```

Open http://localhost:3000. The project uses plain HTML, CSS, and JavaScript with no build step or third-party runtime dependencies.

## Install from a browser

Open the app over HTTPS or localhost in Chrome or Edge. Click **Install app**, or use the browser's install menu. On macOS Sonoma and later, Safari also supports **File → Add to Dock**. Pursuit opens in its own window. Once the first online load finishes caching the app, it can run offline.

## Build the desktop app

Run `npm ci` and then `npm run dist` on the target operating system. Find the installer in `dist/`. Use `npm start` to run the desktop app from source.

## Publish with GitHub Pages

Put the contents of this directory at the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select your main branch and **/(root)**. Share the Pages URL once the deployment finishes. The app uses relative URLs and works under a GitHub Pages repository path.

When updating the app, increment the cache version in `sw.js` and keep the stylesheet and script versions in `index.html` and `sw.js` in sync. The latest page loads on refresh when online.

## Flashing lights

This app is a visual effect. It starts paused and pauses when its tab becomes hidden. Avoid starting it if flashing lights cause discomfort.
