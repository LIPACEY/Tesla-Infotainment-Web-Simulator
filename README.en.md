<div align="center">

# Tesla Infotainment Web Simulator

[简体中文](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator#readme)　/　**English**

**[▶ Open the simulator](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/)**　·　[Download deployment ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/releases/latest/download/Tesla-Infotainment-Web-Simulator-dist.zip)　·　[View fullscreen](docs/screenshots/cn-full-hd.png)

Refreshed Model 3 · Mainland China interface · Live 3D · Offline maps

[Quick start](#quick-start) · [Controls](#controls) · [Preferences](#vehicle-preferences) · [Profiles](#drivers-and-devices) · [Maps](#maps-and-location) · [Performance](#performance) · [Credits](#ai-collaboration) · [File index](#file-index)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/screenshots/cn-park-hefei.png">
  <img src="docs/screenshots/cn-parking.webp" alt="The parked Model 3 expands from a split view into a wider 3D view, then returns via the inset map" width="100%">
</picture>

[Hefei parking view](docs/screenshots/cn-park-hefei.png) · [Shanghai](docs/screenshots/cn-park-shanghai.png) · [Expanded car](docs/screenshots/cn-park-wide.png) · [Night mode](docs/screenshots/cn-night.png)

</div>

An AI-built, unofficial browser recreation of the refreshed Model 3 parking screen for mainland China. Rotate and customize the car on the left, and pan, zoom or search real road data on the right. The simulator retains the map position and route while the car fills the display.

The simulator is intended for learning and demonstration. It is independent of Tesla and cannot connect to or control a real vehicle. The on-screen interface stays in Simplified Chinese.

## Quick start

<sub>[简体中文](README.md#本地启动)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

- **Online**　[Open the simulator](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/), then click **全屏** or press <kbd>F</kbd>.
- **Offline**　[Download the ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip), extract the whole project, and open `index.html`. Keep `src/` and `public/` beside it. The car and both built-in maps work offline.
- **Local server**　Run `node server.mjs` and open [127.0.0.1:4173](http://127.0.0.1:4173/). This lets you test local HTTP modules and browser location.
- **Drag-and-drop hosting**　Extract the [latest deployment ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/releases/latest/download/Tesla-Infotainment-Web-Simulator-dist.zip) and drop the extracted folder into your static host’s upload area. If you are starting from source, run `npm ci` and `npm run build:preview` to create it first. The deployed root should contain `index.html`, `src/` and `public/`. Enable HTTPS for the optional location feature.
- **Updating a live site**　Rebuild and upload the whole `dist/` folder. The stylesheet, startup script and map worker get new filenames when their content changes. If only the dock appears, refresh the page or press <kbd>Ctrl</kbd> + <kbd>F5</kbd> on a PC. In the car, close and reopen the tab while parked. Keep site data to preserve saved driver profiles and vehicle settings.

![The 1920 × 1080 layout with the parked vehicle and Hefei map](docs/screenshots/cn-full-hd.png)

Landscape fullscreen keeps the car and map side by side. Narrow portrait screens stack them and keep the divider draggable. The windowed canvas keeps a 16∶10 aspect ratio so the preferences can remain outside the car display.

## Controls

<sub>[简体中文](README.md#操作指南)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

| Action | How to use it |
| --- | --- |
| Expand and return | In Park, tap or drag the divider. Tap the inset map, drag from the right edge, or press <kbd>Esc</kbd> to return to the split view. |
| Inspect the car | Drag to rotate and use the scroll wheel or pinch to zoom. Tap a hotspot to operate the front trunk, rear trunk, doors or charge port. Double-click the car or press <kbd>R</kbd> to reset the camera. |
| View trip or tire data | Swipe the card below the car, or tap one of its three dots. |
| Aim the vents | Tap the temperature in the dock. Drag either stream up or down to aim it, or pull sideways to split the airflow. Two fingers can adjust the two sides at once. Double-tap one side to reset it, or focus it and use the arrow keys and <kbd>Home</kbd>. |
| Shift and view cameras | Use **P R N D** at the upper left. Reverse opens the virtual garage cameras. The simulator starts in Park after a reload. |
| Open settings and apps | Use the car icon for 14 settings categories, the battery for charging, and the ellipsis for the launcher and dock shortcuts. |
| Exit fullscreen | Tap the small line at the top of the car area or move the pointer to the top edge, then select **退出全屏**. <kbd>F</kbd> and <kbd>Esc</kbd> also work. |

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-vent.png"><img src="docs/screenshots/cn-vent.png" alt="Independent front vents"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-reverse.png"><img src="docs/screenshots/cn-reverse.png" alt="Reverse · virtual garage cameras"></a></td>
  </tr>
  <tr>
    <td align="center">Independent front vents</td>
    <td align="center">Reverse · virtual garage cameras</td>
  </tr>
</table>

## Vehicle preferences

<sub>[简体中文](README.md#外观与里程)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

In windowed mode, open **参数 → 车辆**. The simulator makes room for the drawer and previews changes as you edit. Select **完成** to close it. **恢复默认** only resets the current vehicle settings tab.

- Choose silver, pearl white, gray, blue or red. The standard, Lunar New Year and Christmas styles give 15 combinations.
- Set the odometer, Trip A, distance since charging, estimated range at full charge and battery percentage. The display can show kilometers or percentage.
- Choose Day, Night or Auto. Auto selects the night theme from 19:00 until 06:00 local time.
- Preferences are saved in the current browser. Online, local HTTP and disk versions keep separate preferences. Vent positions reset when you close or reload the page.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-lunar.png"><img src="docs/screenshots/cn-lunar.png" alt="Lunar New Year · Red"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-winter.png"><img src="docs/screenshots/cn-winter.png" alt="Christmas · Pearl White"></a></td>
  </tr>
  <tr>
    <td align="center">Lunar New Year · Red</td>
    <td align="center">Christmas · Pearl White</td>
  </tr>
</table>

## Drivers and devices

<sub>[简体中文](README.md#驾驶员与设备)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

Open **参数 → 驾驶员** to choose or create a profile. In fullscreen, open the profile menu above the map and select **管理驾驶员资料**.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-profile.png"><img src="docs/screenshots/cn-profile.png" alt="Driver profiles and portraits"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-devices.png"><img src="docs/screenshots/cn-devices.png" alt="Phones, Bluetooth and networks"></a></td>
  </tr>
  <tr>
    <td align="center">Driver profiles and portraits</td>
    <td align="center">Phones, Bluetooth and networks</td>
  </tr>
</table>

| Feature | What you can edit |
| --- | --- |
| Profiles | Save up to eight, with an independent name, portrait, phone, Bluetooth list and contacts for each driver. The vehicle name is shared. |
| Portraits | Pick one of ten [presets](public/assets/avatars/SOURCES.md) or upload a file. Drag and zoom to crop it, then apply. The limit is 12 MB and 50 million pixels. The browser keeps a 256 × 256 thumbnail. |
| Saved places | Find Home and Work on each offline map. Hefei and Shanghai save different places. The expanded car view offers shortcuts to preview routes. |
| Device labels | Rename the phone, add Bluetooth devices and save Wi-Fi networks. Each profile holds one phone and up to seven media devices. The vehicle shares up to eight Wi-Fi networks, the selected 4G/5G/LTE label and signal bars. |
| Contacts | Add up to 24 sample contacts per driver and simulate a call. Switching drivers or disconnecting the phone ends the call. |

Profiles stay in the current browser. The simulator does not scan real devices, read your address book, request Wi-Fi passwords or place calls. Uploaded photos stay on your device. Use fictional details on a shared browser, or clear the site's data when done.

## Maps and location

<sub>[简体中文](README.md#地图与定位)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

The startup map is Baohe, Hefei. Use the globe icon or the place name at the lower right to switch to Jing’an, Shanghai. Try searching **合肥南站** or **静安寺** for a route preview. The lightning icon lists sample charging sites and the pin recenters the map.

| Map | Coverage and behavior |
| --- | --- |
| Offline | Both city extracts contain real OpenStreetMap roads and places. The demonstration area extends about 8.4 km outward in Hefei and 14.3 km in Shanghai. |
| Nearby | Choose **定位到我附近** in the globe menu and grant browser permission. The simulator first checks the offline areas and otherwise fetches a small set of OpenFreeMap tiles. [See the Hangzhou example](docs/screenshots/cn-nearby.png). |
| Privacy | Location is requested only when you choose the feature, rounded to three decimal places and kept in memory. Requests for external tiles can reveal the approximate area to the tile provider. The original map stays visible if location is denied, canceled or unavailable. |

[Map sources, licenses and extraction notes](public/assets/map/SOURCES.md). Preview routes, charger availability, traffic, travel times and charge estimates are demonstrations. Do not rely on them for driving.

## Performance

<sub>[简体中文](README.md#性能实测)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

Measured on one desktop in Chromium 145 at 1600 × 1000. Startup numbers are medians from three fresh browser contexts. Interaction measurements use the same 90-step pointer path.

| Metric | Before | Current |
| --- | ---: | ---: |
| Resources loaded in the first 3 seconds | 15.73 MiB | **3.60 MiB** |
| First contentful paint | 124 ms | **72 ms** |
| Map ready | 240 ms | 254 ms |
| Map ready with 4× CPU slowdown | 1,096 ms | **780 ms** |
| Longest startup callback gap with 4× slowdown | 612 ms | **115 ms** |
| First 3 seconds of long-task blocking with 4× slowdown | 1,106 ms | **193 ms** |
| P95 callback gap while panning with 4× slowdown | 83.4 ms | **16.7–16.8 ms** |

Expansion and return each take about 0.58 seconds. These timings describe browser scheduling. Actual presentation depends on the display, browser and GPU. When supported, a worker draws the map using OffscreenCanvas. The app loads live 3D only when an interaction needs it. The 3.67 MiB model retains all 62 meshes and 179,692 triangles. It can fall back to the original 10.38 MiB GLB. Four tested car views produced identical pixels with either model.

## AI collaboration

<sub>[简体中文](README.md#ai-分工)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

**DeepSeek 1214　×　GPT 6.3 Astra　×　Opus 5.6**

The creator chose the three roles below to illustrate the work involved. The individual model versions and assignments are unverified.

| Role | Focus | Example work |
| --- | --- | --- |
| **DeepSeek 1214** | Foundation | HTML, CSS, JavaScript, the initial Three.js integration and the vehicle state. |
| **GPT 6.3 Astra** | Interface and graphics | Mainland parking layout, materials, map, responsive fullscreen, animation and performance. |
| **Opus 5.6** | Usability and testing | Profiles and devices, airflow gestures, regression cases, screenshots and guide. |

**Actual project history**　The creator supplied a DeepSeek-generated starting point and directed the visual and interaction goals. OpenAI Codex revised the Chinese interface, 3D car, maps, personalization, fullscreen, performance, tests and documentation.

<details>
<summary><b>More screens and scope</b></summary>

| Category | Screens |
| --- | --- |
| Navigation | [Route](docs/screenshots/cn-route.png) · [Night route](docs/screenshots/cn-route-night.png) · [Charging sites](docs/screenshots/cn-chargers.png) |
| Vehicle | [Open compartments](docs/screenshots/cn-park-open.png) · [Controls](docs/screenshots/cn-controls.png) · [Dynamics](docs/screenshots/cn-dynamics.png) · [Charging](docs/screenshots/cn-charging.png) · [Preferences](docs/screenshots/cn-parameters.png) |
| Apps | [Launcher](docs/screenshots/cn-launcher.png) · [Climate](docs/screenshots/cn-climate.png) · [Music](docs/screenshots/cn-music.png) · [Energy](docs/screenshots/cn-energy.png) · [Rear display](docs/screenshots/cn-rear.png) |

The parking layout references a [mainland Model 3 photo from Autohome](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490003.html). The climate gesture was informed by the [Model 3 Owner’s Manual](https://www.tesla.cn/ownersmanual/model3/zh_cn/GUID-CED714A6-5EED-4CDC-86B9-39131F5D2FA6.html). The 1600 × 1000 design canvas uses a 614-pixel car pane, a 986-pixel map pane and an 84-pixel dock. Fonts, camera angles, map content and Tesla software releases can introduce visual differences.

Live rotation, moving parts and lighting require WebGL 2. A browser without it shows rendered car images and continues to support maps, paint and layout controls. Camera feeds are still renders from a virtual garage. Weather, vehicle settings, phone, Bluetooth, energy data and media are simulations. The music page has no audio and some apps are placeholders. The project uses device fonts.

</details>

## Build and test

Use Node.js 18 or later. The build was tested with Node.js 24.

```powershell
npm ci
npm run build:preview
npm run preview
```

Check [the standalone build](http://127.0.0.1:4174/). This server reads only `dist/`. To test the package under a path prefix, start `node server.mjs` in another terminal and open [the subdirectory](http://127.0.0.1:4173/dist/). Deploy the contents by uploading the generated folder to a static host. GitHub Pages serves the root of `main` directly, using `.nojekyll`. Keep generated `dist/` out of Git. After changing JavaScript or the model, rebuild and commit the files in `public/local/` so the offline version stays in sync. Run `npm run build:tiles` only when updating decoder dependencies.

<details>
<summary><b>Regression and performance commands</b></summary>

```powershell
python -m pip install playwright Pillow
python -m playwright install chromium

# Offline browser tests
python tools/verify.py
python tools/verify-interactions.py
python tools/verify-personalization.py
python tools/verify-rendering.py

# With node server.mjs running in another terminal
python tools/verify.py --url http://127.0.0.1:4173/dist/
python tools/verify-interactions.py --url http://127.0.0.1:4173/dist/
python tools/verify-personalization.py --url http://127.0.0.1:4173/dist/
python tools/verify-rendering.py --url http://127.0.0.1:4173/dist/
python tools/verify-vehicle.py --url http://127.0.0.1:4173/dist/

# Benchmarks. Run one at a time
python tools/measure-startup.py --verbose
python tools/measure-interactions.py --cpu 4
python tools/measure-motion.py
python tools/measure-motion.py --software
```

Automated checks cover nine fullscreen sizes, 15 car styles, interrupted transitions, two-handed airflow, nearby map failure and cancellation, local portraits, device controls and 3D fallback. The [Chinese guide](README.md#ai-分工) also includes commands for refreshing screenshots and the cover animation.

</details>

## File index

<sub>[简体中文](README.md#文件索引)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

The repository contains **260 files**. The root files are shown below. Expand a group to see each file and its purpose. For drag-and-drop hosting, publish only the generated `dist/` folder.

| File | Purpose |
| --- | --- |
| [`.gitattributes`](.gitattributes) | Keeps line endings consistent and identifies binary, generated and vendor files. |
| [`.gitignore`](.gitignore) | Excludes build folders, local caches and private reference material. |
| [`.nojekyll`](.nojekyll) | Tells GitHub Pages to serve the static files directly. |
| [`index.html`](index.html) | Starts the display, selecting ES modules over HTTP or the offline bundle on disk. |
| [`server.mjs`](server.mjs) | Serves the source tree or previews only the deployment folder with `--dist`. |
| [`package.json`](package.json) | Defines npm scripts and build dependencies. |
| [`package-lock.json`](package-lock.json) | Pins exact package versions and integrity checks for repeatable builds. |
| [`README.md`](README.md) | Chinese guide, demos, performance measurements and file index. |
| [`README.en.md`](README.en.md) | Standalone English edition with the original Chinese button labels. |
| [`NOTICE.md`](NOTICE.md) | Lists credits and licensing for models, maps, portraits and libraries. |

<details>
<summary><b>Interface and interactions</b> · <code>src/</code> · 35</summary>

| File | Purpose |
| --- | --- |
| [`tesla.js`](src/tesla.js) | Starts the UI and coordinates gear, vehicle state, dialogs and dock actions. |
| [`tesla.css`](src/tesla.css) | Styles the main layout, typography, status bar, dock and controls. |
| [`simulator.js`](src/simulator.js) | Handles fullscreen, screen fitting, vehicle preferences and range estimates. |
| [`simulator.css`](src/simulator.css) | Styles the outer toolbar, preferences drawer and fullscreen exit control. |
| [`viewport.css`](src/viewport.css) | Adapts the layout to wide, square and portrait screens and safe areas. |
| [`motion.js`](src/motion.js) | Drives divider gestures, car expansion and swiping between cards. |
| [`motion.css`](src/motion.css) | Positions car transitions, drag handles and swipeable cards. |
| [`night.css`](src/night.css) | Applies the night palette to the display, panels and controls. |
| [`settings.js`](src/settings.js) | Builds vehicle settings, charging controls and quick actions. |
| [`climate.js`](src/climate.js) | Controls climate settings, independent vents, split airflow and two-finger gestures. |
| [`screens.js`](src/screens.js) | Renders secondary apps, including energy charts and the rear display. |
| [`screens.css`](src/screens.css) | Lays out the energy, rear display and other secondary apps. |
| [`music.js`](src/music.js) | Manages the simulated music library, playlists, search and playback progress. |
| [`music.css`](src/music.css) | Styles cover art, playlists, the mini player and playback view. |
| [`data.js`](src/data.js) | Supplies sample tracks, apps, weather, contacts and calendar events. |
| [`assets.js`](src/assets.js) | Maps model, camera and artwork paths and defines paint colors. |
| [`icons.js`](src/icons.js) | Provides reusable SVG icons for controls and apps. |
| [`cn-icons.js`](src/cn-icons.js) | Draws icons specific to the mainland China parking view. |
| [`identity.js`](src/identity.js) | Defines profiles, portraits and device defaults and validates saved preferences. |
| [`personal.js`](src/personal.js) | Edits profiles, phones, saved places, Bluetooth devices and networks. |
| [`personal.css`](src/personal.css) | Styles profile editors, device lists and the portrait crop dialog. |
| [`avatar.js`](src/avatar.js) | Decodes, zooms and crops uploaded portraits in the browser. |
| [`vehicle.js`](src/vehicle.js) | Loads the 3D car and renders bodywork, movable parts and hotspots. |
| [`orbit.js`](src/orbit.js) | Converts drags, wheel input and pinch gestures to camera movement. |
| [`studio.js`](src/studio.js) | Defines paint materials, reflections, lighting and ground shadows. |
| [`seasonal.js`](src/seasonal.js) | Builds Lunar New Year and Christmas accessories for the live car. |
| [`frames.js`](src/frames.js) | Stores placement and dimensions for the silver car’s transition frames. |
| [`style-frames.js`](src/style-frames.js) | Stores frame positions and sizes for each themed car. |
| [`map.js`](src/map.js) | Handles map gestures, search, location, charging sites and route previews. |
| [`map-data.js`](src/map-data.js) | Provides shared coordinates, calibration and map landmarks. |
| [`map-painter.js`](src/map-painter.js) | Draws roads, land use, water and Chinese map labels. |
| [`map-renderer.js`](src/map-renderer.js) | Schedules redraws, reuses cached map areas and handles worker failure. |
| [`map-worker.js`](src/map-worker.js) | Receives drawing jobs and returns map images from a worker. |
| [`nearby.js`](src/nearby.js) | Fetches nearby vector tiles on request and extracts roads and places. |
| [`routing.js`](src/routing.js) | Calculates demo routes and travel times on local road data. |

</details>

<details>
<summary><b>Rendering and map libraries</b> · <code>src/vendor/</code> · 6</summary>

| File | Purpose |
| --- | --- |
| [`LICENSE`](src/vendor/LICENSE) | MIT license for Three.js and its companion modules. |
| [`three.module.js`](src/vendor/three.module.js) | Three.js rendering, scene graph, geometry and materials. |
| [`addons/loaders/GLTFLoader.js`](src/vendor/addons/loaders/GLTFLoader.js) | Loads meshes and materials from glTF and GLB models. |
| [`addons/utils/BufferGeometryUtils.js`](src/vendor/addons/utils/BufferGeometryUtils.js) | Provides geometry buffer helpers used by the loader. |
| [`tiles/decoder.js`](src/vendor/tiles/decoder.js) | Decodes vector tiles for the nearby map. |
| [`tiles/LICENSES.txt`](src/vendor/tiles/LICENSES.txt) | Collects the licenses of the vector tile dependencies. |

</details>

<details>
<summary><b>Build, rendering and tests</b> · <code>tools/</code> · 20</summary>

| File | Purpose |
| --- | --- |
| [`build-local.mjs`](tools/build-local.mjs) | Builds the disk bundle, compressed vehicle model and offline wrapper. |
| [`build-preview.mjs`](tools/build-preview.mjs) | Builds versioned startup assets and checks deployment paths and credits. |
| [`build-tiles.mjs`](tools/build-tiles.mjs) | Rebuilds the vector tile decoder and its license notices. |
| [`pack-vehicle.mjs`](tools/pack-vehicle.mjs) | Repacks model geometry and checks every triangle’s attributes. |
| [`prepare-map.py`](tools/prepare-map.py) | Extracts, filters and compresses the two local OpenStreetMap datasets. |
| [`render-cars.py`](tools/render-cars.py) | Renders the standard car stills from the live model. |
| [`render-styles.py`](tools/render-styles.py) | Renders themed silver cars for Lunar New Year and Christmas. |
| [`render-transition.py`](tools/render-transition.py) | Bakes 33 transparent transition frames and their positions. |
| [`render-variants.py`](tools/render-variants.py) | Bakes stills and sprite sheets for paint and accessory combinations. |
| [`render-garage.py`](tools/render-garage.py) | Uses Blender to render four camera angles of the same virtual garage. |
| [`camera-finish.py`](tools/camera-finish.py) | Adds lens distortion and sensor texture, then exports WebP camera views. |
| [`render-demo.py`](tools/render-demo.py) | Records the parking transition for the animated README image. |
| [`measure-startup.py`](tools/measure-startup.py) | Measures initial resources, paint timing and long tasks over three seconds. |
| [`measure-interactions.py`](tools/measure-interactions.py) | Measures callback intervals for map, airflow and car rotation gestures. |
| [`measure-motion.py`](tools/measure-motion.py) | Measures animation cadence as the car expands and returns. |
| [`verify.py`](tools/verify.py) | Tests split-screen recovery, resizing, vehicle controls, maps, settings and apps. |
| [`verify-interactions.py`](tools/verify-interactions.py) | Tests themes, fullscreen, gesture reversal, dual vents and location errors. |
| [`verify-personalization.py`](tools/verify-personalization.py) | Checks cropping, profile switches, linked devices and storage recovery. |
| [`verify-rendering.py`](tools/verify-rendering.py) | Checks map rendering, rotation and deferred model loading. |
| [`verify-vehicle.py`](tools/verify-vehicle.py) | Compares four renders of the compressed model with the original, pixel by pixel. |

</details>

<details>
<summary><b>Offline runtime, maps and cameras</b> · <code>public/</code> · 13</summary>

| File | Purpose |
| --- | --- |
| [`local/tesla.js`](public/local/tesla.js) | Bundled app and map worker loaded when opening the HTML from disk. |
| [`local/highland.bin`](public/local/highland.bin) | Compressed 3D model fetched on demand over HTTP or HTTPS. |
| [`local/highland.js`](public/local/highland.js) | Script wrapper that loads the same model from disk without a network. |
| [`assets/cabin.svg`](public/assets/cabin.svg) | Front climate panel illustration. |
| [`assets/rear-cabin.svg`](public/assets/rear-cabin.svg) | Rear climate and rear display illustration. |
| [`assets/favicon.svg`](public/assets/favicon.svg) | Fallback icon returned by the local server for favicon requests. |
| [`assets/map/hf.js`](public/assets/map/hf.js) | Offline roads, land, water and places for Baohe, Hefei. |
| [`assets/map/sh.js`](public/assets/map/sh.js) | Offline roads, land, water and places for Jing’an, Shanghai. |
| [`assets/map/SOURCES.md`](public/assets/map/SOURCES.md) | Documents map sources, extraction, location privacy and licenses. |
| [`assets/cameras/front.webp`](public/assets/cameras/front.webp) | Forward view in the simulated garage. |
| [`assets/cameras/rear.webp`](public/assets/cameras/rear.webp) | Rear view displayed in reverse. |
| [`assets/cameras/left.webp`](public/assets/cameras/left.webp) | Left camera view in the garage. |
| [`assets/cameras/right.webp`](public/assets/cameras/right.webp) | Right camera view in the garage. |

</details>

<details>
<summary><b>Portraits and artwork</b> · <code>public/assets/</code> · 22</summary>

| File | Purpose |
| --- | --- |
| [`avatars/SOURCES.md`](public/assets/avatars/SOURCES.md) | Lists portrait photographers, original images and licensing. |
| [`avatars/dusk.webp`](public/assets/avatars/dusk.webp) | Default portrait, Coast at Dusk. |
| [`avatars/alley.webp`](public/assets/avatars/alley.webp) | Street Lights portrait. |
| [`avatars/salt.webp`](public/assets/avatars/salt.webp) | Surf portrait. |
| [`avatars/sunrise.webp`](public/assets/avatars/sunrise.webp) | Alpine Sunrise portrait. |
| [`avatars/cat.webp`](public/assets/avatars/cat.webp) | Window Cat portrait. |
| [`avatars/stars.webp`](public/assets/avatars/stars.webp) | Starry Sky portrait. |
| [`avatars/forest.webp`](public/assets/avatars/forest.webp) | Misty Pines portrait. |
| [`avatars/tide.webp`](public/assets/avatars/tide.webp) | Sunset Silhouette portrait. |
| [`avatars/rain.webp`](public/assets/avatars/rain.webp) | Rainy Street portrait. |
| [`avatars/snow.webp`](public/assets/avatars/snow.webp) | Pink Snow portrait. |
| [`covers/cover-neon-highway.svg`](public/assets/covers/cover-neon-highway.svg) | Vector cover for Neon Highway. |
| [`covers/cover-elevated-breeze.svg`](public/assets/covers/cover-elevated-breeze.svg) | Vector cover for Elevated Breeze. |
| [`covers/cover-starlight.svg`](public/assets/covers/cover-starlight.svg) | Vector cover for Starlight. |
| [`covers/cover-letters-south.svg`](public/assets/covers/cover-letters-south.svg) | Vector cover for Letters from the South. |
| [`covers/cover-quiet-cabin.svg`](public/assets/covers/cover-quiet-cabin.svg) | Vector cover for Quiet Cabin. |
| [`covers/mix-0.webp`](public/assets/covers/mix-0.webp) | Artwork for the Sunset Drive recommendation. |
| [`covers/mix-1.webp`](public/assets/covers/mix-1.webp) | Artwork for Weekend Escape and Evening Breeze. |
| [`covers/mix-2.webp`](public/assets/covers/mix-2.webp) | Artwork for Music Roaming and the night playlist. |
| [`covers/mix-3.webp`](public/assets/covers/mix-3.webp) | Artwork for Chinese Pop and Spring Drive. |
| [`covers/mix-4.webp`](public/assets/covers/mix-4.webp) | Artwork for Daily Picks and Before Dawn. |
| [`covers/mix-5.webp`](public/assets/covers/mix-5.webp) | Artwork for the Sunny Window playlist. |

</details>

<details>
<summary><b>Model, stills and attribution</b> · <code>public/models/highland/</code> · 12</summary>

| File | Purpose |
| --- | --- |
| [`highland.glb`](public/models/highland/highland.glb) | Source model with separated parts for rendering, packing and fallback. |
| [`CREDITS.md`](public/models/highland/CREDITS.md) | Credits the model author and documents adaptations. |
| [`UPSTREAM.md`](public/models/highland/UPSTREAM.md) | Preserves original credits and notes from the upstream model project. |
| [`LICENSE-CC-BY-4.0.txt`](public/models/highland/LICENSE-CC-BY-4.0.txt) | Full CC BY 4.0 terms for the model and its derivatives. |
| [`parked.webp`](public/models/highland/parked.webp) | Silver car in the split parking view. |
| [`wide.webp`](public/models/highland/wide.webp) | Silver car in the expanded view. |
| [`drive.webp`](public/models/highland/drive.webp) | Car image used in Drive. |
| [`reverse.webp`](public/models/highland/reverse.webp) | Car image used in Reverse. |
| [`lunar.webp`](public/models/highland/lunar.webp) | Silver Lunar New Year car in split view. |
| [`lunar-wide.webp`](public/models/highland/lunar-wide.webp) | Silver Lunar New Year car in expanded view. |
| [`winter.webp`](public/models/highland/winter.webp) | Silver Christmas car in split view. |
| [`winter-wide.webp`](public/models/highland/winter-wide.webp) | Silver Christmas car in expanded view. |

</details>

<details>
<summary><b>Default parking transition</b> · <code>public/models/highland/motion/</code> · 33</summary>

| File | Purpose |
| --- | --- |
| [`0.webp`](public/models/highland/motion/0.webp) | Silver car, frame 1 of 33 at 0% of the camera path. |
| [`1.webp`](public/models/highland/motion/1.webp) | Silver car, frame 2 of 33 at 3.125% of the camera path. |
| [`2.webp`](public/models/highland/motion/2.webp) | Silver car, frame 3 of 33 at 6.25% of the camera path. |
| [`3.webp`](public/models/highland/motion/3.webp) | Silver car, frame 4 of 33 at 9.375% of the camera path. |
| [`4.webp`](public/models/highland/motion/4.webp) | Silver car, frame 5 of 33 at 12.5% of the camera path. |
| [`5.webp`](public/models/highland/motion/5.webp) | Silver car, frame 6 of 33 at 15.625% of the camera path. |
| [`6.webp`](public/models/highland/motion/6.webp) | Silver car, frame 7 of 33 at 18.75% of the camera path. |
| [`7.webp`](public/models/highland/motion/7.webp) | Silver car, frame 8 of 33 at 21.875% of the camera path. |
| [`8.webp`](public/models/highland/motion/8.webp) | Silver car, frame 9 of 33 at 25% of the camera path. |
| [`9.webp`](public/models/highland/motion/9.webp) | Silver car, frame 10 of 33 at 28.125% of the camera path. |
| [`10.webp`](public/models/highland/motion/10.webp) | Silver car, frame 11 of 33 at 31.25% of the camera path. |
| [`11.webp`](public/models/highland/motion/11.webp) | Silver car, frame 12 of 33 at 34.375% of the camera path. |
| [`12.webp`](public/models/highland/motion/12.webp) | Silver car, frame 13 of 33 at 37.5% of the camera path. |
| [`13.webp`](public/models/highland/motion/13.webp) | Silver car, frame 14 of 33 at 40.625% of the camera path. |
| [`14.webp`](public/models/highland/motion/14.webp) | Silver car, frame 15 of 33 at 43.75% of the camera path. |
| [`15.webp`](public/models/highland/motion/15.webp) | Silver car, frame 16 of 33 at 46.875% of the camera path. |
| [`16.webp`](public/models/highland/motion/16.webp) | Silver car, frame 17 of 33 at 50% of the camera path. |
| [`17.webp`](public/models/highland/motion/17.webp) | Silver car, frame 18 of 33 at 53.125% of the camera path. |
| [`18.webp`](public/models/highland/motion/18.webp) | Silver car, frame 19 of 33 at 56.25% of the camera path. |
| [`19.webp`](public/models/highland/motion/19.webp) | Silver car, frame 20 of 33 at 59.375% of the camera path. |
| [`20.webp`](public/models/highland/motion/20.webp) | Silver car, frame 21 of 33 at 62.5% of the camera path. |
| [`21.webp`](public/models/highland/motion/21.webp) | Silver car, frame 22 of 33 at 65.625% of the camera path. |
| [`22.webp`](public/models/highland/motion/22.webp) | Silver car, frame 23 of 33 at 68.75% of the camera path. |
| [`23.webp`](public/models/highland/motion/23.webp) | Silver car, frame 24 of 33 at 71.875% of the camera path. |
| [`24.webp`](public/models/highland/motion/24.webp) | Silver car, frame 25 of 33 at 75% of the camera path. |
| [`25.webp`](public/models/highland/motion/25.webp) | Silver car, frame 26 of 33 at 78.125% of the camera path. |
| [`26.webp`](public/models/highland/motion/26.webp) | Silver car, frame 27 of 33 at 81.25% of the camera path. |
| [`27.webp`](public/models/highland/motion/27.webp) | Silver car, frame 28 of 33 at 84.375% of the camera path. |
| [`28.webp`](public/models/highland/motion/28.webp) | Silver car, frame 29 of 33 at 87.5% of the camera path. |
| [`29.webp`](public/models/highland/motion/29.webp) | Silver car, frame 30 of 33 at 90.625% of the camera path. |
| [`30.webp`](public/models/highland/motion/30.webp) | Silver car, frame 31 of 33 at 93.75% of the camera path. |
| [`31.webp`](public/models/highland/motion/31.webp) | Silver car, frame 32 of 33 at 96.875% of the camera path. |
| [`32.webp`](public/models/highland/motion/32.webp) | Silver car, frame 33 of 33 at 100% of the camera path. |

</details>

<details>
<summary><b>Standard paint and motion</b> · <code>public/models/highland/variants/</code> · 25</summary>

| File | Purpose |
| --- | --- |
| [`standard.json`](public/models/highland/variants/standard.json) | Frame bounds used to rebuild the Standard frame table. |
| [`standard-blue/parked.webp`](public/models/highland/variants/standard-blue/parked.webp) | Blue Standard car in split view. |
| [`standard-blue/wide.webp`](public/models/highland/variants/standard-blue/wide.webp) | Blue Standard car in expanded view. |
| [`standard-blue/0.webp`](public/models/highland/variants/standard-blue/0.webp) | Blue Standard car, transition frames 1–8. |
| [`standard-blue/1.webp`](public/models/highland/variants/standard-blue/1.webp) | Blue Standard car, transition frames 9–16. |
| [`standard-blue/2.webp`](public/models/highland/variants/standard-blue/2.webp) | Blue Standard car, transition frames 17–24. |
| [`standard-blue/3.webp`](public/models/highland/variants/standard-blue/3.webp) | Blue Standard car, transition frames 25–32. |
| [`standard-pearl/parked.webp`](public/models/highland/variants/standard-pearl/parked.webp) | Pearl white Standard car in split view. |
| [`standard-pearl/wide.webp`](public/models/highland/variants/standard-pearl/wide.webp) | Pearl white Standard car in expanded view. |
| [`standard-pearl/0.webp`](public/models/highland/variants/standard-pearl/0.webp) | Pearl white Standard car, transition frames 1–8. |
| [`standard-pearl/1.webp`](public/models/highland/variants/standard-pearl/1.webp) | Pearl white Standard car, transition frames 9–16. |
| [`standard-pearl/2.webp`](public/models/highland/variants/standard-pearl/2.webp) | Pearl white Standard car, transition frames 17–24. |
| [`standard-pearl/3.webp`](public/models/highland/variants/standard-pearl/3.webp) | Pearl white Standard car, transition frames 25–32. |
| [`standard-red/parked.webp`](public/models/highland/variants/standard-red/parked.webp) | Red Standard car in split view. |
| [`standard-red/wide.webp`](public/models/highland/variants/standard-red/wide.webp) | Red Standard car in expanded view. |
| [`standard-red/0.webp`](public/models/highland/variants/standard-red/0.webp) | Red Standard car, transition frames 1–8. |
| [`standard-red/1.webp`](public/models/highland/variants/standard-red/1.webp) | Red Standard car, transition frames 9–16. |
| [`standard-red/2.webp`](public/models/highland/variants/standard-red/2.webp) | Red Standard car, transition frames 17–24. |
| [`standard-red/3.webp`](public/models/highland/variants/standard-red/3.webp) | Red Standard car, transition frames 25–32. |
| [`standard-stealth/parked.webp`](public/models/highland/variants/standard-stealth/parked.webp) | Gray Standard car in split view. |
| [`standard-stealth/wide.webp`](public/models/highland/variants/standard-stealth/wide.webp) | Gray Standard car in expanded view. |
| [`standard-stealth/0.webp`](public/models/highland/variants/standard-stealth/0.webp) | Gray Standard car, transition frames 1–8. |
| [`standard-stealth/1.webp`](public/models/highland/variants/standard-stealth/1.webp) | Gray Standard car, transition frames 9–16. |
| [`standard-stealth/2.webp`](public/models/highland/variants/standard-stealth/2.webp) | Gray Standard car, transition frames 17–24. |
| [`standard-stealth/3.webp`](public/models/highland/variants/standard-stealth/3.webp) | Gray Standard car, transition frames 25–32. |

</details>

<details>
<summary><b>Lunar New Year paint and motion</b> · <code>public/models/highland/variants/</code> · 29</summary>

| File | Purpose |
| --- | --- |
| [`lunar.json`](public/models/highland/variants/lunar.json) | Frame bounds used to rebuild the Lunar New Year frame table. |
| [`lunar-silver/0.webp`](public/models/highland/variants/lunar-silver/0.webp) | Silver Lunar New Year car, transition frames 1–8. |
| [`lunar-silver/1.webp`](public/models/highland/variants/lunar-silver/1.webp) | Silver Lunar New Year car, transition frames 9–16. |
| [`lunar-silver/2.webp`](public/models/highland/variants/lunar-silver/2.webp) | Silver Lunar New Year car, transition frames 17–24. |
| [`lunar-silver/3.webp`](public/models/highland/variants/lunar-silver/3.webp) | Silver Lunar New Year car, transition frames 25–32. |
| [`lunar-blue/parked.webp`](public/models/highland/variants/lunar-blue/parked.webp) | Blue Lunar New Year car in split view. |
| [`lunar-blue/wide.webp`](public/models/highland/variants/lunar-blue/wide.webp) | Blue Lunar New Year car in expanded view. |
| [`lunar-blue/0.webp`](public/models/highland/variants/lunar-blue/0.webp) | Blue Lunar New Year car, transition frames 1–8. |
| [`lunar-blue/1.webp`](public/models/highland/variants/lunar-blue/1.webp) | Blue Lunar New Year car, transition frames 9–16. |
| [`lunar-blue/2.webp`](public/models/highland/variants/lunar-blue/2.webp) | Blue Lunar New Year car, transition frames 17–24. |
| [`lunar-blue/3.webp`](public/models/highland/variants/lunar-blue/3.webp) | Blue Lunar New Year car, transition frames 25–32. |
| [`lunar-pearl/parked.webp`](public/models/highland/variants/lunar-pearl/parked.webp) | Pearl white Lunar New Year car in split view. |
| [`lunar-pearl/wide.webp`](public/models/highland/variants/lunar-pearl/wide.webp) | Pearl white Lunar New Year car in expanded view. |
| [`lunar-pearl/0.webp`](public/models/highland/variants/lunar-pearl/0.webp) | Pearl white Lunar New Year car, transition frames 1–8. |
| [`lunar-pearl/1.webp`](public/models/highland/variants/lunar-pearl/1.webp) | Pearl white Lunar New Year car, transition frames 9–16. |
| [`lunar-pearl/2.webp`](public/models/highland/variants/lunar-pearl/2.webp) | Pearl white Lunar New Year car, transition frames 17–24. |
| [`lunar-pearl/3.webp`](public/models/highland/variants/lunar-pearl/3.webp) | Pearl white Lunar New Year car, transition frames 25–32. |
| [`lunar-red/parked.webp`](public/models/highland/variants/lunar-red/parked.webp) | Red Lunar New Year car in split view. |
| [`lunar-red/wide.webp`](public/models/highland/variants/lunar-red/wide.webp) | Red Lunar New Year car in expanded view. |
| [`lunar-red/0.webp`](public/models/highland/variants/lunar-red/0.webp) | Red Lunar New Year car, transition frames 1–8. |
| [`lunar-red/1.webp`](public/models/highland/variants/lunar-red/1.webp) | Red Lunar New Year car, transition frames 9–16. |
| [`lunar-red/2.webp`](public/models/highland/variants/lunar-red/2.webp) | Red Lunar New Year car, transition frames 17–24. |
| [`lunar-red/3.webp`](public/models/highland/variants/lunar-red/3.webp) | Red Lunar New Year car, transition frames 25–32. |
| [`lunar-stealth/parked.webp`](public/models/highland/variants/lunar-stealth/parked.webp) | Gray Lunar New Year car in split view. |
| [`lunar-stealth/wide.webp`](public/models/highland/variants/lunar-stealth/wide.webp) | Gray Lunar New Year car in expanded view. |
| [`lunar-stealth/0.webp`](public/models/highland/variants/lunar-stealth/0.webp) | Gray Lunar New Year car, transition frames 1–8. |
| [`lunar-stealth/1.webp`](public/models/highland/variants/lunar-stealth/1.webp) | Gray Lunar New Year car, transition frames 9–16. |
| [`lunar-stealth/2.webp`](public/models/highland/variants/lunar-stealth/2.webp) | Gray Lunar New Year car, transition frames 17–24. |
| [`lunar-stealth/3.webp`](public/models/highland/variants/lunar-stealth/3.webp) | Gray Lunar New Year car, transition frames 25–32. |

</details>

<details>
<summary><b>Christmas paint and motion</b> · <code>public/models/highland/variants/</code> · 29</summary>

| File | Purpose |
| --- | --- |
| [`winter.json`](public/models/highland/variants/winter.json) | Frame bounds used to rebuild the Christmas frame table. |
| [`winter-silver/0.webp`](public/models/highland/variants/winter-silver/0.webp) | Silver Christmas car, transition frames 1–8. |
| [`winter-silver/1.webp`](public/models/highland/variants/winter-silver/1.webp) | Silver Christmas car, transition frames 9–16. |
| [`winter-silver/2.webp`](public/models/highland/variants/winter-silver/2.webp) | Silver Christmas car, transition frames 17–24. |
| [`winter-silver/3.webp`](public/models/highland/variants/winter-silver/3.webp) | Silver Christmas car, transition frames 25–32. |
| [`winter-blue/parked.webp`](public/models/highland/variants/winter-blue/parked.webp) | Blue Christmas car in split view. |
| [`winter-blue/wide.webp`](public/models/highland/variants/winter-blue/wide.webp) | Blue Christmas car in expanded view. |
| [`winter-blue/0.webp`](public/models/highland/variants/winter-blue/0.webp) | Blue Christmas car, transition frames 1–8. |
| [`winter-blue/1.webp`](public/models/highland/variants/winter-blue/1.webp) | Blue Christmas car, transition frames 9–16. |
| [`winter-blue/2.webp`](public/models/highland/variants/winter-blue/2.webp) | Blue Christmas car, transition frames 17–24. |
| [`winter-blue/3.webp`](public/models/highland/variants/winter-blue/3.webp) | Blue Christmas car, transition frames 25–32. |
| [`winter-pearl/parked.webp`](public/models/highland/variants/winter-pearl/parked.webp) | Pearl white Christmas car in split view. |
| [`winter-pearl/wide.webp`](public/models/highland/variants/winter-pearl/wide.webp) | Pearl white Christmas car in expanded view. |
| [`winter-pearl/0.webp`](public/models/highland/variants/winter-pearl/0.webp) | Pearl white Christmas car, transition frames 1–8. |
| [`winter-pearl/1.webp`](public/models/highland/variants/winter-pearl/1.webp) | Pearl white Christmas car, transition frames 9–16. |
| [`winter-pearl/2.webp`](public/models/highland/variants/winter-pearl/2.webp) | Pearl white Christmas car, transition frames 17–24. |
| [`winter-pearl/3.webp`](public/models/highland/variants/winter-pearl/3.webp) | Pearl white Christmas car, transition frames 25–32. |
| [`winter-red/parked.webp`](public/models/highland/variants/winter-red/parked.webp) | Red Christmas car in split view. |
| [`winter-red/wide.webp`](public/models/highland/variants/winter-red/wide.webp) | Red Christmas car in expanded view. |
| [`winter-red/0.webp`](public/models/highland/variants/winter-red/0.webp) | Red Christmas car, transition frames 1–8. |
| [`winter-red/1.webp`](public/models/highland/variants/winter-red/1.webp) | Red Christmas car, transition frames 9–16. |
| [`winter-red/2.webp`](public/models/highland/variants/winter-red/2.webp) | Red Christmas car, transition frames 17–24. |
| [`winter-red/3.webp`](public/models/highland/variants/winter-red/3.webp) | Red Christmas car, transition frames 25–32. |
| [`winter-stealth/parked.webp`](public/models/highland/variants/winter-stealth/parked.webp) | Gray Christmas car in split view. |
| [`winter-stealth/wide.webp`](public/models/highland/variants/winter-stealth/wide.webp) | Gray Christmas car in expanded view. |
| [`winter-stealth/0.webp`](public/models/highland/variants/winter-stealth/0.webp) | Gray Christmas car, transition frames 1–8. |
| [`winter-stealth/1.webp`](public/models/highland/variants/winter-stealth/1.webp) | Gray Christmas car, transition frames 9–16. |
| [`winter-stealth/2.webp`](public/models/highland/variants/winter-stealth/2.webp) | Gray Christmas car, transition frames 17–24. |
| [`winter-stealth/3.webp`](public/models/highland/variants/winter-stealth/3.webp) | Gray Christmas car, transition frames 25–32. |

</details>

<details>
<summary><b>Guide images</b> · <code>docs/screenshots/</code> · 26</summary>

| File | Purpose |
| --- | --- |
| [`cn-parking.webp`](docs/screenshots/cn-parking.webp) | Animated expansion and return in the parking view. |
| [`cn-park-hefei.png`](docs/screenshots/cn-park-hefei.png) | Hefei parking view and reduced-motion cover. |
| [`cn-full-hd.png`](docs/screenshots/cn-full-hd.png) | Fullscreen layout at 1920 × 1080. |
| [`cn-park-shanghai.png`](docs/screenshots/cn-park-shanghai.png) | Shanghai parking view with the Jing’an map. |
| [`cn-park-wide.png`](docs/screenshots/cn-park-wide.png) | Expanded car with inset map. |
| [`cn-park-open.png`](docs/screenshots/cn-park-open.png) | 3D car with both storage compartments open. |
| [`cn-night.png`](docs/screenshots/cn-night.png) | Night theme while parked. |
| [`cn-route.png`](docs/screenshots/cn-route.png) | Daytime route preview. |
| [`cn-route-night.png`](docs/screenshots/cn-route-night.png) | Nighttime route preview. |
| [`cn-chargers.png`](docs/screenshots/cn-chargers.png) | Nearby charging site results. |
| [`cn-nearby.png`](docs/screenshots/cn-nearby.png) | Nearby map using simulated coordinates in Hangzhou. |
| [`cn-controls.png`](docs/screenshots/cn-controls.png) | Main vehicle controls. |
| [`cn-dynamics.png`](docs/screenshots/cn-dynamics.png) | Driving dynamics settings. |
| [`cn-charging.png`](docs/screenshots/cn-charging.png) | Charge level and limit controls. |
| [`cn-parameters.png`](docs/screenshots/cn-parameters.png) | Paint, mileage and charge preferences. |
| [`cn-lunar.png`](docs/screenshots/cn-lunar.png) | Red Lunar New Year car. |
| [`cn-winter.png`](docs/screenshots/cn-winter.png) | White Christmas car at night. |
| [`cn-profile.png`](docs/screenshots/cn-profile.png) | Driver profiles and portrait picker. |
| [`cn-devices.png`](docs/screenshots/cn-devices.png) | Phone, Bluetooth and network editor. |
| [`cn-climate.png`](docs/screenshots/cn-climate.png) | Climate controls. |
| [`cn-vent.png`](docs/screenshots/cn-vent.png) | Independent vent aiming and split airflow. |
| [`cn-reverse.png`](docs/screenshots/cn-reverse.png) | Reverse camera with side views. |
| [`cn-launcher.png`](docs/screenshots/cn-launcher.png) | App launcher. |
| [`cn-music.png`](docs/screenshots/cn-music.png) | Music browser and simulated player. |
| [`cn-energy.png`](docs/screenshots/cn-energy.png) | Sample energy usage charts. |
| [`cn-rear.png`](docs/screenshots/cn-rear.png) | Rear display preview and controls. |

</details>

---

**Model**　[2024 Tesla Model 3 · RBLXSupercars · CC BY 4.0](public/models/highland/CREDITS.md)<br>
**Maps**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [OpenFreeMap](https://openfreemap.org/) · [OpenMapTiles](https://openmaptiles.org/) · [Map data](public/assets/map/SOURCES.md)<br>
**Portraits**　[Pexels · photographers and sources](public/assets/avatars/SOURCES.md)<br>
**Software**　[Three.js](src/vendor/LICENSE) · [Vector tile decoder](src/vendor/tiles/LICENSES.txt) · [Full notices](NOTICE.md)

Tesla, Model 3 and the names and logos of featured apps belong to their respective owners.

<div align="center">

[↑ Back to top](#tesla-infotainment-web-simulator)　·　[简体中文](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator#readme)

</div>
