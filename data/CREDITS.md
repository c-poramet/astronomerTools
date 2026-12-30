# Data and software credits

- **Star catalog:** David Nash, HYG Database v4.4, distributed as the 8,900-entry naked-eye-stars subset in the `commons-datasets/hyg-star-database` mirror. The file is derived from Hipparcos, Yale Bright Star and Gliese catalogs. Licensed CC BY-SA 4.0; see [HYG-CC-BY-SA-4.0.txt](licenses/HYG-CC-BY-SA-4.0.txt) and the bundled [source notes](HYG-CREDITS.md). Source: https://github.com/datasets/commons-datasets/tree/main/hyg-star-database
- **Messier catalog:** OpenNGC, curated by Mattia Verga. This repository contains a filtered/normalized subset of OpenNGC fields for Messier identifiers; the data is licensed CC BY-SA 4.0. See [OPENNGC-CC-BY-SA-4.0.txt](licenses/OPENNGC-CC-BY-SA-4.0.txt). Source and detailed source attribution: https://github.com/mattiaverga/OpenNGC
- **Ephemeris library:** Don Cross, Astronomy Engine, MIT License. See [ASTRONOMY-LICENSE.txt](../vendor/ASTRONOMY-LICENSE.txt). Source: https://github.com/cosinekitty/astronomy
- **Reference values in tests:** U.S. Naval Observatory Astronomical Applications Department (USNO) and NASA/JPL Horizons. URLs, query parameters, values and tolerances are documented in [tests.js](../tests.js). The references are test fixtures and are not requested from those services at runtime.

The site's application code is not an adaptation of the upstream library source; the astronomy library is kept as a separate vendored dependency.
