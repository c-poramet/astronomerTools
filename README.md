# SKY / LAB

A static, offline-capable night-sky chart that combines an astronomy field guide with a practical observing console. It uses HTML, CSS, vanilla JavaScript modules, a vendored Astronomy Engine build, and catalog files committed in this repository. No build step, backend, key, CDN, or runtime third-party request is needed.

## Run locally

Serve the repository over HTTP (ES modules, catalog fetches and service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. On first load, allow the local catalog files to download and the service worker to cache the app. A local server is only for static files; the app itself has no server logic.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the branch containing these files and the repository root (`/`) as the folder, then save.
5. Open the published Pages URL over HTTPS. The service worker caches the app after that first successful load.

The site uses relative asset URLs and can be published from a repository subpath. Updates are versioned in `sw.js`; use **UPDATE** to check for a newer cache and activate it.

## Using the instrument

- Choose a city or enter latitude, longitude and a fixed UTC offset. **DEVICE** optionally uses the browser's geolocation permission; the coordinates remain in local browser storage.
- The displayed sky follows the live clock until a time is edited or simulated. Use the rate selector, time controls or console.
- Tap/click stars and Solar System symbols to inspect; drag on empty sky to change direction. The chart and app controls have hover, Shift-hover and Alt-hover descriptions. `?` toggles inspect mode.
- The right-side tabs switch between bodies, observing, lessons, charts, commands and help. On narrow screens the same tabs also expose the time/place and layer panels.
- Use `/` to focus the command line. `help` lists the command language. Scripts support `let`, arithmetic, `repeat`, integer `for` ranges, `wait`, macros, time/location animations and `Esc` cancellation. Commands never use `eval`.
- Observation notes, targets, macros, lesson progress and layout are saved in local storage. Export/import scripts as JSON and logs as CSV.
- `tests.html` runs the source-backed astronomy checks and the control/tooltip/layout audits.
- [REPORT.md](REPORT.md) records the verified checks, limitations and intentionally omitted features.

## Catalogs and licenses

See [data/CREDITS.md](data/CREDITS.md) for catalog provenance and [data/licenses/](data/licenses) for the applicable license texts. The Astronomy Engine JavaScript build and its MIT license are in [vendor/](vendor).

## Scope and known approximations

The interface explicitly omits satellites and weather because they require live data. The Milky Way guide is schematic, star figures are a selected set of traditional connections, light pollution is an illustrative Bortle-based cutoff, and planet magnitude curves are estimates. This is a learning and planning aid, not a substitute for a calibrated telescope control system or a certified almanac.
