# Implementation decisions

## Product and runtime

- The project was empty, so the app is implemented as a single static Pages site with no framework or build pipeline. Every data/library dependency is vendored and loaded through relative paths; only the browser's local geolocation and service-worker APIs are optional.
- "No scrolling" means the app viewport and all panels have clipped, fixed-height layouts. Desktop uses a three-column instrument; mobile uses one sky, a panel selector and one active panel. Mobile time/place and layer panels are additional tabs. Panel content is intentionally compact rather than scrollable.
- Text is kept at 12 CSS pixels or larger. Status/category colors are accompanied by textual labels, geometric symbols or line styles. Red night vision changes the UI palette; the sky remains a plotted chart.
- The first-run interface tour is a modal and can be skipped or replayed. Saved state, targets, notes, macros and learning progress use local storage.

## Astronomy and data

- Astronomy Engine is the vendored MIT-licensed JavaScript browser build. Its topocentric equatorial/horizontal coordinates, rise/set, transit, phase and altitude-crossing functions drive the Solar System and event readouts.
- Fixed star and Messier positions are catalog J2000 coordinates. Fixed-star positions use an IAU 1976 precession transform to the displayed epoch. This is a practical approximation and does not apply star proper motions or full apparent-place corrections.
- The bundled HYG-derived file contains the supplied naked-eye catalog down to magnitude 6.5 (CC BY-SA 4.0). The OpenNGC-derived Messier subset is also CC BY-SA 4.0. M102 is represented by NGC 5866 with an explicit note because the identification is disputed; the source catalog also lists M102 as an alias of M101.
- The named-city list uses IANA time zones. Custom raw coordinates use a fixed, editable UTC offset; device location uses the device's current UTC offset. The custom offset is not a daylight-saving rules engine.
- The Milky Way layer is a schematic band, and the constellation overlay connects a limited set of familiar stars rather than drawing official boundaries or all 88 figures.
- Bortle filtering is a visual limiting-magnitude heuristic. The "visible tonight" ranking uses currently-above-horizon catalog objects, current darkness, magnitude, Moon separation, and Bortle class; it is not a full-night visibility forecast.
- Body magnitudes are representative values; the planet-year magnitude curve is an estimate based on geocentric distance. Day-length and altitude curves are computed locally. Chart results should not be treated as published ephemeris data.
- Rise/set and twilight displays use the selected local date. Civil, nautical and astronomical twilight use solar-center altitude thresholds of −6°, −12° and −18°. Circumpolar/no-crossing events display `NO EVENT`.

## Console and interactions

- GUI controls and typed commands route through one dispatcher. The script grammar is intentionally bounded: named variables, basic arithmetic, `repeat`, integer `for` ranges, `wait`, saved one-command macros and the documented animations. It is parsed directly and never evaluated as JavaScript.
- The split view supports choosing a second city and comparing the same instant or matching local clock times. Direction/FOV linking shares the main view controls; split differences report Sun, Moon and target altitude.
- Log exports are CSV; named command macros export/import as versioned JSON. Share hashes use a version tag and include view, time, place, layers, filters, split comparison and trail state.
- Tooltips use hover for identity, Shift-hover for astronomy and Alt-hover for command text. Tap/click is the touch equivalent for object inspection and panel selection.

## Explicit omissions

- Satellites and weather are omitted because current observations require network services, contrary to the static/offline constraint.
- There is no live external reference-data fetch, telescope hardware integration, official constellation boundary database, photometric sky-brightness model, or full magnitude model for every planet.
- The source-backed test page is a deterministic check suite, not a complete independent validation across every date, location or browser.
