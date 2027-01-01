# SKY / LAB delivery report

## Verified

The app is a static HTML/CSS/ES-module site with relative, locally bundled assets. No build step, backend, runtime API key or third-party runtime data request is required. GitHub Pages deployment instructions are in [README.md](README.md).

The browser test page passed all 23 checks in this workspace:

- Sun, Moon and Mars coordinates compared with cited JPL Horizons fixtures; full-Moon time compared with USNO.
- Sun and Moon rise/set plus civil, nautical and astronomical dawn/dusk compared with cited USNO fixtures. Observed differences were 0–1 minute for event times; the Moon coordinate fixture differs by 0.262° RA and 0.429° Dec, within its documented tolerance.
- All 103 audited controls had identity, astronomy and command tooltip text; all 62 buttons had command mappings.
- The Astronomy Engine and bundled catalogs loaded (8,921 stars and 110 Messier rows).
- The constellation catalog resolved 50 figure segments; toggling Figures changed the rendered sky canvas.
- The layout audit found no page overflow or major overlap at 1280×720, 1920×1080, and 390×844.
- Synthetic pointer coverage and a trusted browser mouse drag both changed the sky pointing direction; the latter used a stepped drag. Hovering a sky control also displayed its tooltip.
- A browser smoke check exercised target selection, a parsed arithmetic variable, panel switching and the ecliptic layer command.

Run the repeatable fixture and interface checks by serving the repository over HTTP and opening `tests.html`. The fixture sources and comparison tolerances are linked there.

## Implemented but not exhaustively tested

The app includes time/place controls, sky layers and filters, observing lists and logs, lessons and quizzes, command scripts, split comparison, trails, charts, URL sharing, local persistence, export/import controls, night vision, update controls and service-worker registration. These features were not all exercised end to end across multiple browsers and real devices. In particular, actual offline relaunch/update activation, geolocation permission flows, touch-device operation, file import/export, and every chart, lesson, script and split-view path remain unverified here.

The source-backed fixture suite is a deterministic spot check, not an independent ephemeris validation across dates and locations. A GitHub Pages deployment and its repository-subpath behavior were not run in this workspace.

## Deliberate limitations and cuts

- Satellites and weather are omitted because current observations require live data, conflicting with the offline/no-runtime-request constraint.
- Stellar positions use catalog J2000 coordinates with a practical precession transform; proper motions and full apparent-place corrections are not modeled.
- The Milky Way and constellation figures are schematic/selected, not authoritative boundaries or a complete set of 88 constellation figures.
- Bortle filtering and visibility ranking are heuristics. Planet magnitudes and annual magnitude curves are representative/estimated rather than full precision models.
- Script syntax is intentionally bounded and parsed without `eval`; it is not a general-purpose programming language.
- Telescope hardware integration, a calibrated photometric sky-brightness model and comprehensive independent astronomy validation are out of scope.
