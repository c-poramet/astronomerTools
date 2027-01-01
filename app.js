const Astronomy = window.Astronomy;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const CITIES = {
  bangkok: { name: "Bangkok", lat: 13.7563, lon: 100.5018, zone: "Asia/Bangkok" },
  newyork: { name: "New York", lat: 40.7128, lon: -74.006, zone: "America/New_York" },
  london: { name: "London", lat: 51.5072, lon: -0.1276, zone: "Europe/London" },
  oslo: { name: "Oslo", lat: 59.9139, lon: 10.7522, zone: "Europe/Oslo" },
  quito: { name: "Quito", lat: -0.1807, lon: -78.4678, zone: "America/Guayaquil" },
  sydney: { name: "Sydney", lat: -33.8688, lon: 151.2093, zone: "Australia/Sydney" },
  tokyo: { name: "Tokyo", lat: 35.6762, lon: 139.6503, zone: "Asia/Tokyo" },
  capetown: { name: "Cape Town", lat: -33.9249, lon: 18.4241, zone: "Africa/Johannesburg" },
  maunakea: { name: "Mauna Kea", lat: 19.8207, lon: -155.4681, zone: "Pacific/Honolulu" },
  custom: { name: "Custom", lat: 13.7563, lon: 100.5018, zone: "UTC", offsetHours: -new Date().getTimezoneOffset() / 60 }
};

const BODY_NAMES = ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
const BODY_MAG = { Mercury: -1.0, Venus: -4.1, Mars: 0.7, Jupiter: -2.0, Saturn: 0.7, Uranus: 5.7, Neptune: 7.8 };
const LESSONS = [
  { title: "Celestial sphere", target: "Polaris", text: "The celestial sphere is a useful imaginary shell around Earth. Stars appear fixed on it because they are extremely distant. Altitude and azimuth describe a direction in your local sky.", task: "Find Polaris or the north celestial pole. Change your latitude and notice that the pole's altitude follows the observer's latitude.", check: "Select Polaris in the sky, or open the Northern sky from a northern site." },
  { title: "Earth rotation", target: "Vega", text: "Earth rotates eastward once per sidereal day. Stars therefore appear to move westward, completing a circuit in about 23 h 56 min.", task: "Advance time by six hours and compare Vega's altitude and azimuth.", check: "Set time +6h, then identify Vega again." },
  { title: "Coordinates", target: "Vega", text: "Right ascension and declination are the sky's longitude and latitude, tied to the celestial equator. Alt-az coordinates are tied to your horizon and change with time and place.", task: "Select a star and compare its RA/Dec with its changing altitude/azimuth.", check: "Inspect Vega; the readout includes both coordinate systems." },
  { title: "Seasons and ecliptic", target: "Sun", text: "Earth's axial tilt makes the Sun's annual path (the ecliptic) cross the celestial equator. Seasons come from changing sunlight angle and day length, not changing Earth-Sun distance.", task: "Turn on Equator and Ecliptic and find where the lines cross.", check: "The two great circles meet at the equinox points." },
  { title: "Lunar phases", target: "Moon", text: "The Moon's phase is the sunlit fraction visible from Earth. Its phase cycle follows the changing Sun-Moon angle, not Earth's shadow (except during eclipses).", task: "Advance time by seven days and compare the illuminated fraction.", check: "A week changes the phase by roughly one quarter of a cycle." },
  { title: "Planets and retrograde", target: "Mars", text: "Planets move near the ecliptic. Earth's faster orbit can make an outer planet briefly appear to reverse direction against the stars; this is a line-of-sight effect.", task: "Run the Retrograde trail preset and inspect the planet's changing path.", check: "A retrograde loop is an apparent reversal against background stars." },
  { title: "Precession", target: "Polaris", text: "The slow precession of Earth's rotation axis shifts the equatorial coordinate frame over millennia. This app precesses catalog J2000 stellar positions to the displayed date.", task: "Advance the date by several thousand years and compare the pole and star positions.", check: "At a distant epoch, the celestial pole is no longer next to today's Polaris." }
];
const DEFINITIONS = {
  altitude: "Angular elevation above the local horizon. Positive is above; negative is below.",
  azimuth: "Compass bearing measured clockwise from north: north 0°, east 90°, south 180°, west 270°.",
  "right ascension": "Celestial longitude measured eastward from the vernal equinox, usually in hours from 0 to 24.",
  declination: "Celestial latitude north or south of the celestial equator, from −90° to +90°.",
  "sidereal time": "Earth's rotation angle relative to the stars, expressed as the right ascension crossing the local meridian.",
  ecliptic: "The apparent annual path of the Sun across the sky, and the plane of Earth's orbit projected on the celestial sphere.",
  equator: "The projection of Earth's equator onto the celestial sphere; declination is measured from it.",
  "alt-az": "The local horizon coordinate system: altitude is elevation above the horizon and azimuth is compass bearing from north.",
  "alt-azimuth grid": "Curved local coordinate lines of constant altitude and azimuth, measured from the observing horizon.",
  "equatorial grid": "Right-ascension and declination coordinate lines projected from the celestial reference frame.",
  horizon: "The apparent horizontal plane around the observer; altitude 0° separates above-horizon and below-horizon directions.",
  meridian: "The great circle through the north point, zenith and south point of a local horizon.",
  "celestial pole": "The point where Earth's rotation axis intersects the celestial sphere.",
  constellations: "Traditional named sky regions and line figures; the line patterns here connect selected bright catalog stars.",
  star: "A self-luminous sphere of plasma. The bundled HYG catalog supplies star names, magnitudes and J2000 coordinates.",
  planet: "A non-self-luminous body orbiting the Sun. Its plotted position is computed for the displayed date.",
  moon: "Earth's natural satellite. Its phase is set by the Sun-Moon geometry, and its position is calculated for the displayed date.",
  sun: "The star at the center of the Solar System; its apparent daily path is caused mainly by Earth's rotation.",
  "deep-sky object": "A non-solar-system object such as a star cluster, nebula or galaxy; catalog magnitudes are approximate.",
  precession: "The slow change in the orientation of Earth's rotation axis, which shifts the equatorial coordinate frame.",
  refraction: "Atmospheric bending that makes celestial objects appear higher, especially near the horizon.",
  "limiting magnitude": "The faintest stellar magnitude displayed. Larger magnitude numbers mean fainter stars.",
  "bortle scale": "A nine-level qualitative scale of night-sky darkness. Lower numbers mean darker skies.",
  "celestial sphere": "An imaginary sphere centered on an observer used to describe directions to celestial objects.",
  "milky way": "The luminous band of our barred spiral galaxy as seen from within its disk.",
  "open cluster": "A group of stars formed together and loosely bound by gravity.",
  "globular cluster": "A dense, approximately spherical cluster of old stars orbiting a galaxy.",
  galaxy: "A gravitationally bound system of stars, gas, dust and dark matter.",
  nebula: "An interstellar cloud of gas and dust; it may emit, reflect or absorb light.",
  "planetary nebula": "An expanding shell of gas shed by a dying low- or intermediate-mass star.",
  "supernova remnant": "Expanding material left by a stellar explosion."
};
Object.assign(DEFINITIONS, {
  g: "Galaxy: a gravitationally bound system of stars, gas, dust and dark matter.",
  gcl: "Globular cluster: a dense, roughly spherical cluster of old stars.",
  ocl: "Open cluster: a loose association of stars formed from the same molecular cloud.",
  hii: "H II region: ionized hydrogen gas around hot young stars.",
  pn: "Planetary nebula: glowing gas expelled by a dying low- or intermediate-mass star.",
  snr: "Supernova remnant: expanding gas and dust from a stellar explosion.",
  "constellation figure": "A traditional stick figure linking selected bright stars; it is a visual aid, not a physical structure.",
  "ecliptic line": "The Sun's apparent annual path, projected onto the celestial sphere.",
  "equatorial line": "The celestial equator, projection of Earth's equator onto the sky.",
  "horizon line": "The local horizon at altitude 0°."
});

const DEFAULT_LAYERS = { horizon: true, altaz: false, eqgrid: false, equator: false, ecliptic: false, meridian: false, poles: false, constellations: true, milkyway: false, labels: true };
const state = {
  time: new Date(), live: true, rate: 1, place: { ...CITIES.bangkok }, cityKey: "bangkok",
  layers: { ...DEFAULT_LAYERS }, magnitude: 6.5, type: "all", constellation: "all", above: false,
  refraction: "off", bortle: 5, optics: "eye", az: 180, alt: 45, fov: 100, selected: "Vega",
  inspect: false, night: false, circleBinocular: false, circleEyepiece: false,
  split: false, splitLinked: false, splitTime: null, splitPlace: null, splitAz: 180, splitAlt: 45, splitFov: 100, trail: [], trailName: "",
  trailStart: null, trailEnd: null, compareKey: "oslo", compareMode: "instant",
  targets: JSON.parse(localStorage.getItem("skylab.targets") || "[]"),
  logs: JSON.parse(localStorage.getItem("skylab.logs") || "[]"),
  progress: JSON.parse(localStorage.getItem("skylab.progress") || "[]"),
  macros: JSON.parse(localStorage.getItem("skylab.macros") || "{}"),
  history: [], variables: {}, scriptToken: 0, lastCommand: "", panel: "planets",
  stars: [], messier: [], constellationLines: [], tutorial: false
};

const wrap = (deg) => ((deg % 360) + 360) % 360;
const signed = (deg) => ((deg + 540) % 360) - 180;
const rad = (deg) => deg * Math.PI / 180;
const deg = (radians) => radians * 180 / Math.PI;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const csvRows = (text, delimiter = ",") => {
  const rows = []; let row = []; let cell = ""; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted && c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === delimiter && !quoted) { row.push(cell); cell = ""; }
    else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); if (row.some(Boolean)) rows.push(row);
      row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const headers = rows.shift() || [];
  return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""])));
};

function localDateTime(date = state.time) {
  if (Number.isFinite(state.place.offsetHours)) {
    const shifted = new Date(date.getTime() + state.place.offsetHours * 3600000);
    return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}-${String(shifted.getUTCDate()).padStart(2, "0")}T${String(shifted.getUTCHours()).padStart(2, "0")}:${String(shifted.getUTCMinutes()).padStart(2, "0")}`;
  }
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: state.place.zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const v = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return `${v.year}-${v.month}-${v.day}T${v.hour}:${v.minute}`;
}
function zoneOffsetMinutes(date, zone = state.place.zone) {
  if (Number.isFinite(state.place.offsetHours)) return state.place.offsetHours * 60;
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const v = Object.fromEntries(parts.map(p => [p.type, Number(p.value)]));
  return Math.round((Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second) - date.getTime()) / 60000);
}
function localInputToUTC(value) {
  if (!value) return new Date();
  const [day, clock] = value.split("T");
  const [year, month, date] = day.split("-").map(Number);
  const [hour, minute] = clock.split(":").map(Number);
  const naive = Date.UTC(year, month - 1, date, hour, minute);
  const offset = zoneOffsetMinutes(new Date(naive));
  return new Date(naive - offset * 60000);
}
function fmtTime(date, includeDate = false) {
  if (!date) return "—";
  if (Number.isFinite(state.place.offsetHours)) {
    const shifted = new Date(date.getTime() + state.place.offsetHours * 3600000);
    return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...(includeDate ? { day: "2-digit", month: "short" } : {}), hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(shifted);
  }
  return new Intl.DateTimeFormat("en-GB", { timeZone: state.place.zone, ...(includeDate ? { day: "2-digit", month: "short" } : {}), hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(date);
}
function fmtUtc(date = state.time) { return date.toISOString().replace("T", " ").slice(0, 19) + " Z"; }

function observer() { return new Astronomy.Observer(state.place.lat, state.place.lon, 0); }
function precessJ2000(raHours, decDegrees, date) {
  const t = (date.getTime() / 86400000 + 2440587.5 - 2451545.0) / 36525;
  const ra = rad(raHours * 15), dec = rad(decDegrees);
  const zeta = rad((2306.2181 * t + 0.30188 * t * t + 0.017998 * t * t * t) / 3600);
  const z = rad((2306.2181 * t + 1.09468 * t * t + 0.018203 * t * t * t) / 3600);
  const theta = rad((2004.3109 * t - 0.42665 * t * t - 0.041833 * t * t * t) / 3600);
  const a = Math.cos(dec) * Math.sin(ra + zeta);
  const b = Math.cos(theta) * Math.cos(dec) * Math.cos(ra + zeta) - Math.sin(theta) * Math.sin(dec);
  const c = Math.sin(theta) * Math.cos(dec) * Math.cos(ra + zeta) + Math.cos(theta) * Math.sin(dec);
  return { ra: wrap(deg(Math.atan2(a, b) + z)) / 15, dec: deg(Math.asin(clamp(c, -1, 1))) };
}
function equatorialToHorizontal(raHours, decDegrees, date = state.time, place = state.place) {
  const lst = wrap((Astronomy.SiderealTime(date) + place.lon / 15) * 15);
  const ha = rad(signed(lst - raHours * 15));
  const dec = rad(decDegrees), lat = rad(place.lat);
  const altitude = Math.asin(Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha));
  const azimuth = Math.atan2(-Math.sin(ha) * Math.cos(dec), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(ha));
  return { az: wrap(deg(azimuth)), alt: deg(altitude), ra: raHours, dec: decDegrees };
}
function bodyCoordinates(name, date = state.time, place = state.place) {
  if (!Astronomy || !Astronomy.Body[name]) return null;
  const eq = Astronomy.Equator(Astronomy.Body[name], date, new Astronomy.Observer(place.lat, place.lon, 0), true, true);
  const h = Astronomy.Horizon(date, new Astronomy.Observer(place.lat, place.lon, 0), eq.ra, eq.dec, state.refraction === "normal" ? "normal" : undefined);
  return { ra: eq.ra, dec: eq.dec, alt: h.altitude, az: h.azimuth, dist: eq.dist };
}
function fixedCoordinates(obj, date = state.time, place = state.place) {
  const eq = precessJ2000(Number(obj.right_ascension_hours), Number(obj.declination_degrees), date);
  return equatorialToHorizontal(eq.ra, eq.dec, date, place);
}
function getCatalogObject(name) {
  const query = String(name).trim().toLowerCase();
  if (!query) return null;
  const bodyName = ["sun", "moon", ...BODY_NAMES].find(n => n.toLowerCase() === query);
  if (bodyName) {
    const coord = bodyCoordinates(bodyName);
    if (coord) return { name: bodyName, type: bodyName === "Sun" ? "sun" : bodyName === "Moon" ? "moon" : "planet", magnitude: BODY_MAG[bodyName] ?? (bodyName === "Sun" ? -26.74 : -12.7), constellation: "", ...coord };
  }
  const star = state.stars.find(s => s.name.toLowerCase() === query || s.designation.toLowerCase() === query);
  if (star) return { name: star.name || star.designation || `HIP ${star.hipparcos_id}`, type: "star", magnitude: Number(star.magnitude), constellation: star.constellation, ...fixedCoordinates(star) };
  const m = state.messier.find(o => o.messier.toLowerCase() === query || o.catalog.toLowerCase() === query || o.common_name.toLowerCase() === query);
  if (m) {
    const coord = equatorialToHorizontal(parseRa(m.ra), parseDec(m.dec));
    return { name: `${m.messier} · ${m.common_name || m.catalog}`, type: "messier", magnitude: Number(m.mag) || 10, constellation: m.constellation, ...coord };
  }
  return null;
}
function parseRa(value) {
  const parts = String(value).match(/[\d.]+/g)?.map(Number) || [0];
  return (parts[0] + (parts[1] || 0) / 60 + (parts[2] || 0) / 3600) % 24;
}
function parseDec(value) {
  const negative = String(value).trim().startsWith("-");
  const parts = String(value).match(/[\d.]+/g)?.map(Number) || [0];
  const result = parts[0] + (parts[1] || 0) / 60 + (parts[2] || 0) / 3600;
  return negative ? -result : result;
}
function angularSeparation(a, b) {
  const ra1 = rad(a.ra * 15), ra2 = rad(b.ra * 15), d1 = rad(a.dec), d2 = rad(b.dec);
  return deg(Math.acos(clamp(Math.sin(d1) * Math.sin(d2) + Math.cos(d1) * Math.cos(d2) * Math.cos(ra1 - ra2), -1, 1)));
}

function altitudeFor(body, date) {
  const coord = bodyCoordinates(body, date);
  return coord?.alt ?? -90;
}
function eventDate(method, ...args) {
  const result = method(...args);
  const date = result?.date || result?.time?.date;
  return date ? new Date(date.getTime()) : null;
}
const eventCache = new Map();
function dailyEvents(date = state.time) {
  const dayKey = `${localDateTime(date).slice(0, 10)}:${state.place.lat}:${state.place.lon}:${state.place.zone}:${state.selected}`;
  if (eventCache.has(dayKey)) return eventCache.get(dayKey);
  const obs = observer();
  const start = localInputToUTC(`${localDateTime(date).slice(0, 10)}T00:00`);
  const sunRise = eventDate(Astronomy.SearchRiseSet, Astronomy.Body.Sun, obs, +1, start, 1, 0);
  const sunSet = eventDate(Astronomy.SearchRiseSet, Astronomy.Body.Sun, obs, -1, start, 1, 0);
  const moonRise = eventDate(Astronomy.SearchRiseSet, Astronomy.Body.Moon, obs, +1, start, 1, 0);
  const moonSet = eventDate(Astronomy.SearchRiseSet, Astronomy.Body.Moon, obs, -1, start, 1, 0);
  const transit = eventDate(Astronomy.SearchHourAngle, Astronomy.Body.Sun, obs, 0, start, +1);
  const twilight = [-6, -12, -18].map(altitude => {
    const dusk = eventDate(Astronomy.SearchAltitude, Astronomy.Body.Sun, obs, -1, start, 1, altitude);
    const dawn = eventDate(Astronomy.SearchAltitude, Astronomy.Body.Sun, obs, +1, new Date(start.getTime() + 12 * 3600000), 1, altitude);
    return { altitude, dusk, dawn };
  });
  const targetEvents = calculateTargetEvents(state.selected, start);
  const result = { sunRise, sunSet, moonRise, moonSet, transit, twilight, targetEvents };
  eventCache.clear();
  eventCache.set(dayKey, result);
  return result;
}
function calculateTargetEvents(name, start) {
  if (!name) return { rise: null, transit: null, set: null };
  const position = time => getCatalogObjectAt(name, time, state.place);
  let prevTime = new Date(start), prev = position(prevTime), rise = null, set = null;
  let max = prev?.alt ?? -90, transit = prevTime;
  const samples = 96;
  for (let i = 1; i <= samples; i++) {
    const time = new Date(start.getTime() + i * 900000), current = position(time);
    if (!current) return { rise: null, transit: null, set: null };
    if (current.alt > max) { max = current.alt; transit = time; }
    if (prev && ((prev.alt < 0 && current.alt >= 0) || (prev.alt >= 0 && current.alt < 0))) {
      let lo = prevTime.getTime(), hi = time.getTime(), rises = prev.alt < 0;
      for (let j = 0; j < 9; j++) {
        const mid = (lo + hi) / 2, test = position(new Date(mid));
        if ((test.alt >= 0) === rises) lo = mid; else hi = mid;
      }
      const event = new Date((lo + hi) / 2);
      if (rises) rise = event; else set = event;
    }
    prev = current; prevTime = time;
  }
  return { rise, transit, set };
}

function setPlace(key) {
  const city = CITIES[key];
  if (!city) throw new Error(`Unknown site "${key}". Example: place city bangkok`);
  state.cityKey = key; state.place = { ...city };
  $("#latitude").value = city.lat; $("#longitude").value = city.lon; $("#city").value = key;
  if ($("#utc-offset")) $("#utc-offset").value = city.offsetHours ?? (zoneOffsetMinutes(state.time, city.zone) / 60).toFixed(2);
  if ($("#utc-offset")) $("#utc-offset").value = city.offsetHours ?? (zoneOffsetMinutes(state.time, city.zone) / 60).toFixed(2);
  $("#sky-site").textContent = city.name.toUpperCase();
  updateAll();
}
function updatePlaceFromInputs() {
  const lat = Number($("#latitude").value), lon = Number($("#longitude").value);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) throw new Error("Latitude must be from −90° to +90°. Example: place lat 13.7563");
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) throw new Error("Longitude must be from −180° to +180°. Example: place lon 100.5018");
  const offsetHours = Number($("#utc-offset").value);
  if (!Number.isFinite(offsetHours) || offsetHours < -12 || offsetHours > 14) throw new Error("UTC offset must be from −12 to +14 hours. Example: place offset 7");
  state.cityKey = "custom"; state.place = { name: "Custom site", lat, lon, zone: "UTC", offsetHours };
  $("#city").value = "custom"; $("#sky-site").textContent = "CUSTOM SITE"; updateAll();
}

function setPanel(panel) {
  const known = ["planets", "observe", "learn", "charts", "console", "help", "place", "layers"];
  if (!known.includes(panel)) throw new Error(`Unknown panel "${panel}". Example: panel observe`);
  if (panel === "place" || panel === "layers") state.panel = panel;
  else state.panel = panel;
  $$("#panel-tabs [data-panel-button]").forEach(b => b.classList.toggle("active", b.dataset.panelButton === panel));
  $$(".tool-panel").forEach(p => { p.hidden = p.dataset.toolPanel !== panel; p.classList.toggle("mobile-active", p.dataset.toolPanel === panel); });
  $$(".module").forEach(p => p.classList.toggle("mobile-active", p.dataset.panel === panel));
  if (panel === "charts") drawChart();
  if (panel === "console") setTimeout(() => $("#command-input").focus(), 0);
}

function logConsole(message, type = "") {
  const out = $("#console-output");
  if (!out) return;
  const line = document.createElement("div");
  line.className = `console-line ${type}`;
  line.textContent = message;
  out.append(line);
  while (out.childElementCount > 70) out.firstElementChild.remove();
  out.scrollTop = out.scrollHeight;
}
function tokenize(command) {
  const tokens = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let match;
  while ((match = re.exec(command))) tokens.push(match[1] ?? match[2] ?? match[3]);
  return tokens;
}
function splitStatements(script) {
  const out = []; let part = ""; let depth = 0; let quote = "";
  for (const c of script) {
    if (quote) { part += c; if (c === quote) quote = ""; continue; }
    if (c === '"' || c === "'") { quote = c; part += c; continue; }
    if (c === "{") depth++;
    if (c === "}") depth--;
    if (c === ";" && depth === 0) { if (part.trim()) out.push(part.trim()); part = ""; }
    else part += c;
  }
  if (part.trim()) out.push(part.trim());
  return out;
}
function expandVars(text) {
  return text.replace(/\$([A-Za-z_]\w*)/g, (full, key) => {
    if (!(key in state.variables)) throw new Error(`Variable $${key} is not set. Example: let step = 1`);
    return String(state.variables[key]);
  });
}
function durationMs(value) {
  const match = String(value).match(/^([+-]?\d+(?:\.\d+)?)(sd|s|m|h|d|y)$/i);
  if (!match) throw new Error(`Invalid duration "${value}". Example: time +2h`);
  const units = { s: 1000, m: 60000, h: 3600000, d: 86400000, sd: 86164.0905 * 1000, y: 365.2422 * 86400000 };
  return Number(match[1]) * units[match[2].toLowerCase()];
}
function numericValue(text) {
  const n = Number(text);
  if (Number.isFinite(n)) return n;
  const match = String(text).match(/^([+-]?\d+(?:\.\d+)?)(sd|s|m|h|d|y)$/i);
  if (match) return durationMs(text) / 86400000;
  throw new Error(`Expected a number or duration. Example: let days = 7`);
}

async function executeScript(source, token = state.scriptToken) {
  for (const statement of splitStatements(source)) {
    if (token !== state.scriptToken) return;
    const repeat = statement.match(/^repeat\s+(\d+)\s*\{([\s\S]*)\}$/i);
    const loop = statement.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(-?\d+)\.\.(-?\d+)(?:\s+step\s+(-?\d+))?\s*\{([\s\S]*)\}$/i);
    const wait = statement.match(/^wait\s+(\d+(?:\.\d+)?)(ms|s|m)$/i);
    if (repeat) {
      const count = Number(repeat[1]);
      if (count > 100) throw new Error("Repeat is capped at 100 iterations. Example: repeat 3 { time +1h }");
      for (let i = 0; i < count; i++) { if (token !== state.scriptToken) return; await executeScript(repeat[2], token); }
    } else if (loop) {
      const start = Number(loop[2]), end = Number(loop[3]), step = Number(loop[4] || 1);
      if (!step || Math.abs((end - start) / step) > 100) throw new Error("Loop requires a nonzero step and at most 100 iterations. Example: for n in 1..3 { time +1h }");
      for (let n = start; step > 0 ? n <= end : n >= end; n += step) {
        state.variables[loop[1]] = n;
        if (token !== state.scriptToken) return;
        await executeScript(expandVars(loop[5]), token);
      }
    } else if (wait) {
      const ms = Number(wait[1]) * ({ ms: 1, s: 1000, m: 60000 }[wait[2].toLowerCase()]);
      await new Promise(resolve => setTimeout(resolve, Math.min(ms, 30000)));
    } else {
      const letMatch = statement.match(/^let\s+([A-Za-z_]\w*)\s*=\s*(.+)$/i);
      if (letMatch) {
        const expr = expandVars(letMatch[2]).trim();
        const arithmetic = expr.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/);
        if (arithmetic) {
          const a = Number(arithmetic[1]), b = Number(arithmetic[3]);
          state.variables[letMatch[1]] = ({ "+": a + b, "-": a - b, "*": a * b, "/": b ? a / b : NaN })[arithmetic[2]];
          if (!Number.isFinite(state.variables[letMatch[1]])) throw new Error("Division by zero is not allowed.");
        } else state.variables[letMatch[1]] = numericValue(expr);
        logConsole(`${letMatch[1]} = ${state.variables[letMatch[1]]}`);
      } else {
        await dispatch(expandVars(statement), true);
      }
    }
  }
}

function helpText() {
  return "Commands: help | explain <term> | panel <place|layers|planets|observe|learn|charts|console|help> | place city <id> | place lat <deg> | place lon <deg> | time live|set <local-date>|+/-<duration> | rate <n> | target <name> | layer <name> on|off | filter magnitude|type|constellation|above <value> | observe bortle|optics <value> | trail draw|preset <name> | chart <type> | share | log add|export | scripts export|import | macro save|run <name> | animate time +/-<duration> step <duration> | animate loc <city,...> hold <duration> | repeat n { ... } | for n in a..b { ... } | wait <duration> | stop";
}

async function dispatch(raw, echo = false) {
  const command = String(raw).trim();
  if (!command) return;
  if (echo) logConsole(`> ${command}`, "command");
  state.history.push(command); state.lastCommand = command;
  const expanded = command.trim();
  const tokens = tokenize(expanded);
  const head = (tokens.shift() || "").toLowerCase();
  try {
    if (head === "help") { logConsole(helpText()); setPanel("console"); return; }
    if (head === "explain") {
      const term = tokens.join(" ").toLowerCase();
      const object = state.messier.find(x => x.messier.toLowerCase() === term || x.common_name.toLowerCase() === term || x.catalog.toLowerCase() === term);
      const text = DEFINITIONS[term]
        || (object ? `${object.messier} (${object.catalog}) is a ${object.type} deep-sky object in the bundled Messier catalog. Its coordinates and class come from OpenNGC.` : null)
        || (state.stars.some(s => (s.name || "").toLowerCase() === term || (s.designation || "").toLowerCase() === term) ? `${tokens.join(" ")} is a named star in the bundled HYG catalog. Its J2000 position is precessed to the display epoch before plotting.` : null);
      if (!text) throw new Error(`No definition for "${tokens.join(" ")}". Example: explain ecliptic`);
      logConsole(`${tokens.join(" ")}: ${text}`); setPanel("console"); return;
    }
    if (head === "panel") { setPanel((tokens[0] || "").toLowerCase()); return; }
    if (head === "place") {
      const op = (tokens.shift() || "").toLowerCase();
      if (op === "city") setPlace((tokens[0] || "").toLowerCase());
      else if (op === "lat") { $("#latitude").value = Number(tokens[0]); updatePlaceFromInputs(); }
      else if (op === "lon") { $("#longitude").value = Number(tokens[0]); updatePlaceFromInputs(); }
      else if (op === "offset") {
        const offsetHours = Number(tokens[0]);
        if (!Number.isFinite(offsetHours) || offsetHours < -12 || offsetHours > 14) throw new Error("UTC offset must be from −12 to +14 hours. Example: place offset 7");
        $("#utc-offset").value = offsetHours; state.cityKey = "custom";
        state.place = { ...state.place, name: "Custom site", zone: "UTC", offsetHours }; $("#city").value = "custom"; updateAll();
      } else if (op === "device") {
        if (!navigator.geolocation) throw new Error("Device location is unavailable. Example: place city bangkok");
        navigator.geolocation.getCurrentPosition(position => {
          state.cityKey = "custom";
          state.place = { name: "Device location", lat: position.coords.latitude, lon: position.coords.longitude, zone: "UTC", offsetHours: -new Date().getTimezoneOffset() / 60 };
          $("#latitude").value = state.place.lat; $("#longitude").value = state.place.lon; $("#utc-offset").value = state.place.offsetHours;
          $("#city").value = "custom"; $("#sky-site").textContent = "DEVICE LOCATION"; updateAll();
          logConsole("Device location set. Coordinates remain on this device.");
        }, error => logConsole(`ERROR: device location failed: ${error.message}`, "error"), { enableHighAccuracy: false, timeout: 10000 });
      } else throw new Error("Use place city <id>, place lat <degrees>, place lon <degrees>, place offset <hours> or place device. Example: place city bangkok");
      return;
    }
    if (head === "time") {
      const value = tokens.join(" ");
      if (value === "live" || value === "now") { state.live = true; state.time = new Date(); state.rate = 1; $("#sim-rate").value = "1"; }
      else if (value === "pause") { state.live = false; state.rate = 0; $("#sim-rate").value = "0"; }
      else if (value.startsWith("set ")) { state.live = false; state.time = localInputToUTC(value.slice(4)); $("#sim-time").value = localDateTime(state.time); }
      else if (/^[+-]\d/.test(value)) { state.live = false; state.time = new Date(state.time.getTime() + durationMs(value)); $("#sim-time").value = localDateTime(state.time); }
      else throw new Error("Use time live, time set YYYY-MM-DDTHH:mm or time +2h. Example: time +1d");
      updateAll(); return;
    }
    if (head === "rate") {
      const n = Number(tokens[0]);
      if (!Number.isFinite(n) || n < 0 || n > 86400) throw new Error("Rate must be 0 to 86400. Example: rate 60");
      state.rate = n; if (n !== 1) state.live = false; if (n === 1) state.live = true;
      $("#sim-rate").value = String(n); updateAll(); return;
    }
    if (head === "layer") {
      const key = (tokens.shift() || "").toLowerCase();
      if (!(key in state.layers)) throw new Error(`Unknown layer "${key}". Example: layer horizon on`);
      state.layers[key] = !tokens[0] || tokens[0] === "toggle" ? !state.layers[key] : !["off", "false", "0"].includes(tokens[0].toLowerCase());
      const input = $(`[data-layer="${key}"]`); if (input) input.checked = state.layers[key];
      drawSky(); return;
    }
    if (head === "filter") {
      const key = (tokens.shift() || "").toLowerCase(), value = tokens.join(" ");
      if (key === "magnitude") { state.magnitude = clamp(Number(value), 0, 6.5); $("#magnitude").value = state.magnitude; $("#mag-label").value = state.magnitude.toFixed(1); }
      else if (key === "type") { state.type = value.toLowerCase(); $("#object-filter").value = state.type; }
      else if (key === "constellation") { state.constellation = value; $("#const-filter").value = value; }
      else if (key === "above") { state.above = value === "on" || value === "true" || value === "1"; $("#above-only").checked = state.above; }
      else throw new Error("Use filter magnitude <n>, type <all|star|planet|messier>, constellation <code>, or above on. Example: filter magnitude 4");
      updateAll(); return;
    }
    if (head === "refraction") { state.refraction = tokens[0] === "on" || tokens[0] === "normal" ? "normal" : "off"; $("#refraction").value = state.refraction; drawSky(); return; }
    if (head === "view") {
      const axis = (tokens.shift() || "").toLowerCase(), n = Number(tokens[0]);
      if (!Number.isFinite(n)) throw new Error("View requires degrees. Example: view az 180");
      if (axis === "az") { state.az = wrap(n); $("#view-az").value = state.az; }
      else if (axis === "alt") { state.alt = clamp(n, -10, 90); $("#view-alt").value = state.alt; }
      else if (axis === "fov") { state.fov = clamp(n, 5, 180); $("#fov").value = state.fov; }
      else throw new Error("Use view az|alt|fov <degrees>. Example: view fov 60");
      if (state.splitLinked) { state.splitAz = state.az; state.splitAlt = state.alt; state.splitFov = state.fov; }
      drawSky(); return;
    }
    if (head === "target") {
      const value = tokens.join(" ");
      if (value.toLowerCase().startsWith("remove ")) {
        const name = value.slice(7); state.targets = state.targets.filter(x => x !== name);
        localStorage.setItem("skylab.targets", JSON.stringify(state.targets)); renderTargets(); return;
      }
      if (!value || value === "add") {
        if (!state.selected) throw new Error("Select an object first. Example: target Vega");
        if (!state.targets.includes(state.selected)) state.targets.push(state.selected);
        localStorage.setItem("skylab.targets", JSON.stringify(state.targets)); renderTargets(); return;
      }
      if (value.toLowerCase() === "sun" || value.toLowerCase() === "moon" || getCatalogObject(value)) {
        state.selected = value; $("#target-input").value = value; renderObservation(); updateAll(); return;
      }
      throw new Error(`Object "${value}" not found. Try Vega, M31, Jupiter, Sun or Moon.`);
    }
    if (head === "circle") {
      const which = (tokens[0] || "").toLowerCase();
      if (which === "binocular") state.circleBinocular = !state.circleBinocular;
      else if (which === "eyepiece") state.circleEyepiece = !state.circleEyepiece;
      else throw new Error("Use circle binocular or circle eyepiece. Example: circle binocular");
      drawSky(); return;
    }
    if (head === "split") {
      const op = (tokens.shift() || "toggle").toLowerCase();
      if (op === "toggle") { state.split = !state.split; $("#split-wrap").hidden = !state.split; drawSky(); return; }
      if (op === "link") {
        state.splitLinked = !state.splitLinked;
        if (state.splitLinked) { state.splitAz = state.az; state.splitAlt = state.alt; state.splitFov = state.fov; }
        drawSky(); return;
      }
      if (op === "compare") {
        const key = (tokens.shift() || $("#compare-site").value).toLowerCase(), mode = (tokens.shift() || $("#compare-mode").value).toLowerCase();
        if (!CITIES[key]) throw new Error(`Unknown comparison site "${key}". Example: split compare oslo instant`);
        if (!["instant", "clock"].includes(mode)) throw new Error("Comparison mode must be instant or clock. Example: split compare oslo clock");
        state.compareKey = key; state.compareMode = mode; state.split = true;
        state.splitPlace = { ...CITIES[key] };
        state.splitAz = state.az; state.splitAlt = state.alt; state.splitFov = state.fov;
        if (mode === "clock") {
          const local = localDateTime(state.time), original = state.place;
          state.place = { ...state.splitPlace }; state.splitTime = localInputToUTC(local); state.place = original;
        } else state.splitTime = new Date(state.time);
        $("#split-wrap").hidden = false; drawSky(); return;
      }
      throw new Error("Use split toggle, split link or split compare <city> instant|clock. Example: split compare oslo instant");
    }
    if (head === "inspect") { state.inspect = !state.inspect; $("#inspect-toggle").classList.toggle("active", state.inspect); return; }
    if (head === "night") { state.night = !state.night; document.body.classList.toggle("night-vision", state.night); return; }
    if (head === "observe") {
      const op = (tokens.shift() || "").toLowerCase(), value = tokens[0];
      if (op === "bortle") { const n = Number(value); if (n < 1 || n > 9 || !Number.isInteger(n)) throw new Error("Bortle class is an integer from 1 to 9. Example: observe bortle 4"); state.bortle = n; $("#bortle").value = String(n); }
      else if (op === "optics" && ["eye", "binocular", "telescope"].includes(value)) { state.optics = value; $("#optics").value = value; }
      else throw new Error("Use observe bortle 1..9 or observe optics eye|binocular|telescope. Example: observe optics binocular");
      updateAll(); return;
    }
    if (head === "log") {
      const op = (tokens.shift() || "").toLowerCase();
      if (op === "add") {
        state.logs.push({ utc: new Date().toISOString(), target: state.selected || "", site: state.place.name, lat: state.place.lat, lon: state.place.lon, note: tokens.join(" ") || $("#log-note").value || "" });
        localStorage.setItem("skylab.logs", JSON.stringify(state.logs)); $("#log-note").value = ""; logConsole("Observation saved locally."); return;
      }
      if (op === "export") { download("sky-lab-observations.csv", rowsToCsv(state.logs), "text/csv"); return; }
      throw new Error("Use log add <note> or log export. Example: log add clear seeing");
    }
    if (head === "trail") {
      const op = (tokens.shift() || "").toLowerCase();
      if (op === "object") { $("#trail-object").value = tokens[0] || "Vega"; return; }
      if (op === "step") { $("#trail-step").value = tokens[0] || "24"; return; }
      if (op === "start") { state.trailStart = localInputToUTC(tokens.join(" ")); $("#trail-start").value = localDateTime(state.trailStart); return; }
      if (op === "end") { state.trailEnd = localInputToUTC(tokens.join(" ")); $("#trail-end").value = localDateTime(state.trailEnd); return; }
      if (op === "draw") {
        const start = state.trailStart || state.time, end = state.trailEnd || new Date(start.getTime() + 12 * 86400000);
        const days = (end - start) / 86400000;
        if (days <= 0) throw new Error("Trail end must be after its start. Example: trail start 2026-01-01T20:00");
        calculateTrail($("#trail-object").value, days, Number($("#trail-step").value), "", start); return;
      }
      if (op === "preset") { const preset = (tokens[0] || "").toLowerCase(); if (!["diurnal", "retrograde", "analemma"].includes(preset)) throw new Error("Preset must be diurnal, retrograde or analemma. Example: trail preset diurnal"); calculateTrail(preset === "retrograde" ? "Mars" : preset === "analemma" ? "Sun" : $("#trail-object").value, preset === "retrograde" ? 365 : 1, preset === "retrograde" ? 168 : preset === "analemma" ? 24 * 7 : 1, preset); return; }
      throw new Error("Use trail draw or trail preset diurnal|retrograde|analemma. Example: trail draw");
    }
    if (head === "chart") { const kind = tokens[0] || "altitude"; $("#chart-type").value = kind; setPanel("charts"); drawChart(); return; }
    if (head === "learn") {
      const op = (tokens.shift() || "").toLowerCase();
      if (op === "lesson") { const n = Number(tokens[0]); const index = Number.isInteger(n) ? n - 1 : LESSONS.findIndex(l => l.title.toLowerCase() === tokens.join(" ").toLowerCase()); if (index < 0 || index >= LESSONS.length) throw new Error("Choose lesson 1–7 or its title. Example: learn lesson 2"); $("#lesson-select").value = String(index); showLesson(index); setPanel("learn"); }
      else if (op === "check") checkLesson();
      else if (op === "answer") answerQuiz(tokens[0]);
      else throw new Error("Use learn lesson <1..7>, learn check or learn answer <0..2>. Example: learn lesson 1");
      return;
    }
    if (head === "tutorial") { const op = tokens[0] || "replay"; if (op === "replay") { $("#tutorial-dialog").showModal(); state.tutorial = true; } else if (op === "skip" || op === "finish") { $("#tutorial-dialog").close(); localStorage.setItem("skylab.tutorial", "seen"); state.tutorial = false; } else throw new Error("Use tutorial replay or tutorial skip. Example: tutorial replay"); return; }
    if (head === "share") { shareState(); return; }
    if (head === "update") { checkUpdate(); return; }
    if (head === "history") { logConsole(state.history.slice(-15).map((x, i) => `${i + 1}. ${x}`).join("\n") || "No commands yet."); return; }
    if (head === "stop") { state.scriptToken++; state.rate = 0; state.live = false; $("#sim-rate").value = "0"; $("#script-state").textContent = "STOPPED"; $("#script-lamp").className = "lamp amber"; logConsole("Script stopped."); updateAll(); return; }
    if (head === "macro") {
      const op = (tokens.shift() || "").toLowerCase();
      if (op === "save") { const name = tokens.join(" ") || `macro-${Object.keys(state.macros).length + 1}`; state.macros[name] = state.history.at(-2) || state.lastCommand; localStorage.setItem("skylab.macros", JSON.stringify(state.macros)); renderMacros(); logConsole(`Saved macro "${name}".`); }
      else if (op === "run") { const name = tokens.join(" "); if (!state.macros[name]) throw new Error(`Macro "${name}" does not exist. Example: macro save tour`); await executeScript(state.macros[name]); }
      else throw new Error("Use macro save <name> or macro run <name>. Example: macro save tour");
      return;
    }
    if (head === "scripts") {
      const op = (tokens[0] || "").toLowerCase();
      if (op === "export") download("sky-lab-scripts.json", JSON.stringify({ version: 1, macros: state.macros }, null, 2), "application/json");
      else if (op === "import") $("#import-file").click();
      else throw new Error("Use scripts export or scripts import. Example: scripts export");
      return;
    }
    if (head === "animate") {
      const kind = (tokens.shift() || "").toLowerCase();
      if (kind === "time") {
        const delta = tokens[0]; const stepAt = tokens.indexOf("step");
        if (!delta || stepAt < 0 || !tokens[stepAt + 1]) throw new Error("Use animate time +5y step 1d. Example: animate time +1y step 1d");
        await animateTime(delta, tokens[stepAt + 1]); return;
      }
      if (kind === "loc") {
        const holdAt = tokens.indexOf("hold"); if (holdAt < 0) throw new Error("Use animate loc bangkok,oslo,quito hold 2s");
        await animateLocations(tokens.slice(0, holdAt).join("").split(","), tokens[holdAt + 1] || "1s", tokens.includes("clock"));
        return;
      }
      throw new Error("Use animate time +5y step 1d or animate loc bangkok,oslo hold 2s. Example: animate time +1y step 1d");
    }
    if (head === "import") { $("#import-file").click(); return; }
    if (head === "console" && tokens[0] === "submit") { const v = $("#command-input").value; $("#command-input").value = ""; await executeScript(v); return; }
    throw new Error(`Unknown command "${head}". Example: help`);
  } catch (error) {
    logConsole(`ERROR: ${error.message}`, "error");
    if (!echo) console.error(error);
  }
}

async function animateTime(deltaText, stepText) {
  const token = ++state.scriptToken; const delta = durationMs(deltaText); const step = durationMs(stepText);
  if (!step || Math.sign(step) !== Math.sign(delta)) throw new Error("Animation step must move toward the end. Example: animate time +5y step 1d");
  const start = new Date(state.time), end = new Date(start.getTime() + delta), direction = Math.sign(delta);
  state.live = false; $("#script-state").textContent = "RUNNING"; $("#script-lamp").className = "lamp green";
  for (let t = start.getTime(); direction > 0 ? t <= end.getTime() : t >= end.getTime(); t += step) {
    if (token !== state.scriptToken) return;
    state.time = new Date(t); $("#sim-time").value = localDateTime(state.time); updateAll();
    await new Promise(resolve => setTimeout(resolve, 90));
  }
  $("#script-state").textContent = "IDLE"; $("#script-lamp").className = "lamp";
}
async function animateLocations(keys, holdText, sameClock = false) {
  const token = ++state.scriptToken; const hold = durationMs(holdText);
  if (!hold || hold < 0) throw new Error("Hold time must be positive. Example: animate loc bangkok,oslo hold 2s");
  const initialTime = new Date(state.time);
  state.split = true; $("#split-wrap").hidden = false;
  for (const key of keys) {
    if (token !== state.scriptToken) return;
    if (!CITIES[key]) throw new Error(`Unknown site "${key}". Example: animate loc bangkok,oslo hold 2s`);
    setPlace(key);
    const siteA = state.place;
    const cityB = CITIES[keys[(keys.indexOf(key) + 1) % keys.length]];
    state.splitPlace = { ...cityB };
    if (sameClock) {
      const local = localDateTime(initialTime);
      const prev = state.place;
      state.place = { ...cityB };
      state.splitTime = localInputToUTC(local);
      state.place = prev;
    } else state.splitTime = initialTime;
    state.splitLinked = false;
    drawSky();
    await new Promise(resolve => setTimeout(resolve, Math.min(hold, 10000)));
    state.splitPlace = { ...siteA };
  }
  state.splitPlace = null; state.splitTime = null; drawSky();
}

function rowsToCsv(rows) {
  if (!rows.length) return "utc,target,site,latitude,longitude,note\n";
  const keys = ["utc", "target", "site", "lat", "lon", "note"];
  return [keys.join(","), ...rows.map(row => keys.map(k => `"${String(row[k] ?? "").replaceAll('"', '""')}"`).join(","))].join("\n");
}
function download(filename, text, type) {
  const a = document.createElement("a"); const url = URL.createObjectURL(new Blob([text], { type }));
  a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function shareState() {
  const data = {
    version: 1, cityKey: state.cityKey, lat: state.place.lat, lon: state.place.lon, zone: state.place.zone, offsetHours: state.place.offsetHours,
    time: state.time.toISOString(), live: state.live, rate: state.rate, az: state.az, alt: state.alt, fov: state.fov,
    layers: state.layers, mag: state.magnitude, type: state.type, constellation: state.constellation,
    above: state.above, refraction: state.refraction, bortle: state.bortle, optics: state.optics,
    selected: state.selected, panel: state.panel, night: state.night,
    split: state.split, splitLinked: state.splitLinked, compareKey: state.compareKey, compareMode: state.compareMode,
    splitTime: state.splitTime?.toISOString() || null, splitPlace: state.splitPlace ? { lat: state.splitPlace.lat, lon: state.splitPlace.lon, zone: state.splitPlace.zone, name: state.splitPlace.name } : null,
    splitAz: state.splitAz, splitAlt: state.splitAlt, splitFov: state.splitFov,
    trail: state.trail.map(p => ({ az: p.az, alt: p.alt, date: p.date.toISOString() })), trailName: state.trailName
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
  const url = `${location.href.split("#")[0]}#sky=v1.${encoded}`;
  history.replaceState(null, "", url);
  navigator.clipboard?.writeText(url).then(() => logConsole("Share URL copied to clipboard.")).catch(() => logConsole(`Share URL: ${url}`));
  logConsole(`Share state encoded in URL hash (${url.length} chars).`);
}
function readShareState() {
  const match = location.hash.match(/^#sky=v1\.([A-Za-z0-9_-]+)$/);
  if (!match) return;
  try {
    const json = decodeURIComponent(escape(atob(match[1].replaceAll("-", "+").replaceAll("_", "/"))));
    const data = JSON.parse(json);
    if (data.version !== 1) throw new Error("Unsupported share state version.");
    if (CITIES[data.cityKey]) setPlace(data.cityKey);
    else { state.cityKey = "custom"; state.place = { name: "Shared site", lat: Number(data.lat), lon: Number(data.lon), zone: data.zone || "UTC", offsetHours: Number(data.offsetHours) }; }
    state.time = new Date(data.time); state.live = Boolean(data.live); state.rate = Number(data.rate) || 0;
    state.az = Number(data.az); state.alt = Number(data.alt); state.fov = Number(data.fov);
    state.layers = { ...DEFAULT_LAYERS, ...data.layers }; state.magnitude = Number(data.mag) || 6.5;
    state.type = data.type || "all"; state.constellation = data.constellation || "all"; state.above = Boolean(data.above);
    state.refraction = data.refraction || "off"; state.bortle = Number(data.bortle) || 5; state.optics = data.optics || "eye";
    state.selected = data.selected || "Vega"; state.night = Boolean(data.night);
    state.split = Boolean(data.split); state.splitLinked = Boolean(data.splitLinked);
    state.compareKey = data.compareKey || "oslo"; state.compareMode = data.compareMode || "instant";
    state.splitTime = data.splitTime ? new Date(data.splitTime) : null; state.splitPlace = data.splitPlace || null;
    state.splitAz = Number(data.splitAz) || state.az; state.splitAlt = Number(data.splitAlt) || state.alt; state.splitFov = Number(data.splitFov) || state.fov;
    state.trail = Array.isArray(data.trail) ? data.trail : []; state.trailName = data.trailName || "";
    $("#sim-time").value = localDateTime(state.time); $("#view-az").value = state.az; $("#view-alt").value = state.alt; $("#fov").value = state.fov;
    $("#magnitude").value = state.magnitude; $("#bortle").value = String(state.bortle); $("#optics").value = state.optics;
    $("#compare-site").value = state.compareKey; $("#compare-mode").value = state.compareMode; $("#split-wrap").hidden = !state.split;
    document.body.classList.toggle("night-vision", state.night); updateAll(); setPanel(data.panel || "planets");
  } catch (error) { logConsole(`Could not load shared state: ${error.message}`, "error"); }
}

function renderTargets() {
  const targetList = $("#target-list"); targetList.replaceChildren();
  state.targets.forEach(name => {
    const row = document.createElement("div"); row.className = "target-row";
    const select = document.createElement("button"); select.textContent = name; select.dataset.command = `target ${name}`;
    Object.assign(select.dataset, { control: "", what: "Saved observing target", astro: "Select a saved star, planet or deep-sky object for inspection.", cmd: `target ${name}` });
    const remove = document.createElement("button"); remove.textContent = "×"; remove.dataset.command = `target remove ${name}`; remove.setAttribute("aria-label", `Remove ${name}`);
    Object.assign(remove.dataset, { control: "", what: "Remove target", astro: "Remove this item from the locally saved target list.", cmd: `target remove ${name}` });
    row.append(select, remove); targetList.append(row);
  });
}
function renderMacros() {
  const select = $("#macro-select"); const selected = select.value; select.replaceChildren(new Option("SELECT MACRO", ""));
  for (const name of Object.keys(state.macros)) select.add(new Option(name, name));
  select.value = selected;
}
function renderObservation() {
  const target = getCatalogObject(state.selected);
  $("#selection-readout").textContent = target ? `${target.name} · ALT ${target.alt.toFixed(1)}° · AZ ${target.az.toFixed(1)}°` : "SELECT AN OBJECT";
  $("#selection-status").textContent = target ? `TARGET ${target.name.toUpperCase()}` : "NO TARGET";
  const visible = [], moon = bodyCoordinates("Moon"), sunAlt = bodyCoordinates("Sun")?.alt ?? 0;
  const darkness = clamp(-sunAlt / 18, 0, 1);
  for (const star of state.stars) {
    const mag = Number(star.magnitude); if (mag > Math.min(6.5, state.magnitude) || (state.constellation !== "all" && star.constellation !== state.constellation)) continue;
    const pos = fixedCoordinates(star);
    if (pos.alt <= 0) continue;
    const moonSep = moon ? angularSeparation(pos, moon) : 180;
    const magLimit = state.optics === "eye" ? 6.5 : state.optics === "binocular" ? 9 : 12;
    if (mag > magLimit) continue;
    const score = pos.alt * 0.08 + (6 - mag) * 1.2 + Math.min(moonSep, 90) / 30 + darkness * 2 - state.bortle * .3;
    visible.push({ name: star.name || star.designation || `HIP ${star.hipparcos_id}`, alt: pos.alt, mag, score, constellation: star.constellation });
  }
  for (const obj of state.messier) {
    const mag = Number(obj.mag); if (Number.isFinite(mag) && mag > 12) continue;
    const pos = equatorialToHorizontal(parseRa(obj.ra), parseDec(obj.dec));
    if (pos.alt <= 0) continue;
    const sep = moon ? angularSeparation(pos, moon) : 180;
    const score = pos.alt * .08 + (9 - (Number.isFinite(mag) ? mag : 10)) * .7 + Math.min(sep, 90) / 30 + darkness * 2 - state.bortle * .25;
    visible.push({ name: obj.messier, alt: pos.alt, mag: Number.isFinite(mag) ? mag : 10, score, constellation: obj.constellation });
  }
  for (const body of BODY_NAMES) {
    const pos = bodyCoordinates(body); if (!pos || pos.alt <= 0) continue;
    visible.push({ name: body, alt: pos.alt, mag: BODY_MAG[body], score: pos.alt * .08 + 4 + darkness * 2 - state.bortle * .2, constellation: "" });
  }
  visible.sort((a, b) => b.score - a.score);
  const list = $("#visible-list"); list.replaceChildren();
  visible.slice(0, 7).forEach(item => {
    const row = document.createElement("div"); row.className = "visible-row";
    const button = document.createElement("button"); button.textContent = item.name; button.dataset.command = `target ${item.name}`;
    Object.assign(button.dataset, { control: "", what: "Visible tonight target", astro: "Ranked using current altitude, catalog brightness, solar darkness, Moon separation and Bortle class.", cmd: `target ${item.name}` });
    const detail = document.createElement("span"); detail.textContent = `${item.alt.toFixed(0)}° · ${item.mag.toFixed(1)}m`;
    row.append(button, detail); list.append(row);
  });
}

function renderBodies() {
  const table = $("#body-table"); table.replaceChildren();
  const names = ["Sun", "Moon", ...BODY_NAMES];
  for (const name of names) {
    const pos = bodyCoordinates(name);
    const row = document.createElement("div"); row.className = "body-row";
    const select = document.createElement("button"); select.textContent = name; select.dataset.command = `target ${name}`;
    Object.assign(select.dataset, { control: "", what: `${name} position`, astro: "Topocentric position for the displayed instant, computed by the bundled Astronomy Engine.", cmd: `target ${name}` });
    const coord = document.createElement("span"); coord.textContent = pos ? `AZ ${pos.az.toFixed(0)}°` : "—";
    Object.assign(coord.dataset, { tip: `${name} azimuth`, what: "Azimuth", astro: "Compass direction clockwise from north for this body's topocentric position.", cmd: `target ${name}` });
    const mag = document.createElement("span"); mag.textContent = `${BODY_MAG[name] ?? (name === "Moon" ? -12.7 : -26.7)}m`;
    Object.assign(mag.dataset, { tip: `${name} magnitude estimate`, what: "Approximate visual magnitude", astro: "Solar System apparent magnitudes vary with orbital distance and phase; this compact display uses a typical value.", cmd: `explain magnitude` });
    const alt = document.createElement("span"); alt.className = "body-alt"; alt.textContent = pos ? `${pos.alt.toFixed(0)}°` : "—";
    Object.assign(alt.dataset, { tip: `${name} altitude`, what: "Altitude", astro: "Angular elevation above the observer's horizon at the displayed time.", cmd: `target ${name}` });
    row.append(select, coord, mag, alt); table.append(row);
  }
}
function renderRiseSet() {
  const events = dailyEvents();
  $("#dark-window").textContent = events.twilight[2].dusk && events.twilight[2].dawn
    ? `${fmtTime(events.twilight[2].dusk)}–${fmtTime(events.twilight[2].dawn)}`
    : "NO FULL DARKNESS";
  const detail = $("#rise-set");
  detail.innerHTML = "";
  const rows = [
    [`${state.selected.toUpperCase()} RISE`, events.targetEvents.rise],
    [`${state.selected.toUpperCase()} TRANSIT`, events.targetEvents.transit],
    [`${state.selected.toUpperCase()} SET`, events.targetEvents.set],
    ["SUN RISE", events.sunRise], ["SUN TRANSIT", events.transit], ["SUN SET", events.sunSet],
    ["MOON RISE", events.moonRise], ["MOON SET", events.moonSet],
    ["CIVIL DUSK", events.twilight[0].dusk], ["CIVIL DAWN", events.twilight[0].dawn],
    ["NAUTICAL DUSK", events.twilight[1].dusk], ["NAUTICAL DAWN", events.twilight[1].dawn],
    ["ASTRO DUSK", events.twilight[2].dusk], ["ASTRO DAWN", events.twilight[2].dawn]
  ];
  for (const [label, date] of rows) {
    const a = document.createElement("span"); a.textContent = label;
    Object.assign(a.dataset, { tip: label, what: label.toLowerCase(), astro: "Rise, transit, set or twilight crossing computed for this observing site and local date.", cmd: "panel observe" });
    const b = document.createElement("output"); b.textContent = date ? fmtTime(date) : "NO EVENT";
    b.dataset.tip = label; b.dataset.what = label.toLowerCase(); b.dataset.astro = "Computed locally by Astronomy Engine for this site and date."; b.dataset.cmd = "panel observe";
    detail.append(a, b);
  }
}

function updateStatus() {
  const utc = $("#utc"); utc.textContent = fmtUtc(state.time);
  $("#local-time").textContent = fmtTime(state.time, true);
  $("#coords").textContent = `${state.place.lat.toFixed(2)}°, ${state.place.lon.toFixed(2)}°`;
  $("#lst").textContent = `${((Astronomy.SiderealTime(state.time) + state.place.lon / 15 + 24) % 24).toFixed(2)} h`;
  $("#sun-alt").textContent = `${bodyCoordinates("Sun")?.alt.toFixed(1)}°`;
  const phaseAngle = Astronomy.MoonPhase(state.time), illum = (1 - Math.cos(rad(phaseAngle))) / 2;
  const phaseName = phaseAngle < 22.5 || phaseAngle >= 337.5 ? "NEW" : phaseAngle < 157.5 ? "WAXING" : phaseAngle < 202.5 ? "FULL" : "WANING";
  $("#moon-phase").textContent = `${phaseName} ${(illum * 100).toFixed(0)}%`;
  $("#phase-detail").textContent = `${phaseAngle.toFixed(0)}° · ${(illum * 100).toFixed(0)}% lit`;
  $("#moon-altitude").textContent = `${bodyCoordinates("Moon")?.alt.toFixed(1)}°`;
  const target = getCatalogObject(state.selected), moon = bodyCoordinates("Moon");
  $("#moon-separation").textContent = target && moon ? `${angularSeparation(target, moon).toFixed(1)}°` : "—";
  $("#rate-readout").textContent = `${state.rate}×`;
  $("#mode-label").textContent = state.live ? "LIVE" : "SIMULATED";
  $("#mode-label").className = state.live ? "mode-live" : "mode-sim";
  $("#sim-time").value = localDateTime(state.time);
}
function updateAll() {
  updateStatus(); drawSky(); renderBodies(); renderRiseSet(); renderObservation();
  if ($("#panel-charts") && !$("#panel-charts").hidden) drawChart();
}

const CONSTELLATION_CHAINS = {
  Ori: ["Bet Ori", "Gam Ori", "Del Ori", "Eps Ori", "Zet Ori", "Alp Ori", "Kap Ori", "Bet Ori"],
  UMa: ["Alp UMa", "Bet UMa", "Gam UMa", "Del UMa", "Eps UMa", "Zet UMa", "Eta UMa", "Del UMa"],
  Cas: ["Alp Cas", "Bet Cas", "Gam Cas", "Del Cas", "Eps Cas"],
  Cyg: ["Deneb", "Gam Cyg", "Eps Cyg", "Albireo", "Del Cyg", "Gam Cyg"],
  Lyr: ["Vega", "Eps Lyr", "Zet Lyr", "Sulafat", "Vega"],
  Sco: ["Antares", "Sig Sco", "Tau Sco", "Eps Sco", "Mu Sco", "Zet Sco", "Antares"],
  Leo: ["Regulus", "Eta Leo", "Algieba", "Zosma", "Denebola", "Regulus"],
  Tau: ["Aldebaran", "Elnath", "Alcyone", "Aldebaran"],
  Gem: ["Castor", "Pollux", "Alhena", "Wasat", "Mebsuta", "Castor"],
  CrB: ["Alphecca", "Nusakan", "Gamma CrB", "Delta CrB", "Epsilon CrB"]
};
const GREEK_ABBREVIATIONS = {
  alpha: "alp", beta: "bet", gamma: "gam", delta: "del", epsilon: "eps",
  zeta: "zet", eta: "eta", theta: "the", iota: "iot", kappa: "kap",
  lambda: "lam", mu: "mu", nu: "nu", xi: "xi", omicron: "omi", pi: "pi",
  rho: "rho", sigma: "sig", tau: "tau", upsilon: "ups", phi: "phi",
  chi: "chi", psi: "psi", omega: "ome"
};
let starLookup = null;
function bayerKey(value) {
  const match = String(value).trim().match(/^(?:\d+\s*)?([a-z]+)\s*\d*\s*([a-z]{3})$/i);
  if (!match) return "";
  const greek = match[1].toLowerCase();
  return `${GREEK_ABBREVIATIONS[greek] || greek}:${match[2].toLowerCase()}`;
}
function starByName(name) {
  if (!starLookup) {
    starLookup = new Map();
    const add = (key, star) => {
      if (!key) return;
      const current = starLookup.get(key);
      if (!current || Number(star.magnitude) < Number(current.magnitude)) starLookup.set(key, star);
    };
    for (const star of state.stars) {
      add(String(star.name).trim().toLowerCase(), star);
      add(String(star.designation).trim().toLowerCase(), star);
      add(bayerKey(star.designation), star);
    }
  }
  const query = String(name).trim().toLowerCase();
  return starLookup.get(query) || starLookup.get(bayerKey(query)) || null;
}
function constellationFigureLines(date = state.time, place = state.place) {
  const coordinates = new Map();
  const pointFor = name => {
    if (!coordinates.has(name)) {
      const star = starByName(name);
      coordinates.set(name, star ? fixedCoordinates(star, date, place) : null);
    }
    return coordinates.get(name);
  };
  const lines = [];
  for (const chain of Object.values(CONSTELLATION_CHAINS)) {
    for (let i = 1; i < chain.length; i++) {
      const from = pointFor(chain[i - 1]), to = pointFor(chain[i]);
      if (from && to) lines.push([from, to]);
    }
  }
  return lines;
}
function drawSky() {
  if (skyDrag?.moved) return;
  const canvas = $("#sky"); if (!canvas) return;
  const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(rect.width * dpr), pixelHeight = Math.round(rect.height * dpr);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  canvas.style.transform = "";
  canvas.classList.remove("is-dragging");
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawSkyCanvas(ctx, rect.width, rect.height, state.time, state.place, state.az, state.alt, false);
  if (state.split) drawSplit();
}
function drawSkyCanvas(ctx, width, height, date, place, centerAz, centerAlt, secondary, fieldOfView = state.fov) {
  if (!secondary) pickPoints = [];
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#071019"; ctx.fillRect(0, 0, width, height);
  const fov = clamp(fieldOfView, 5, 180), vFov = fov * height / width;
  const project = (az, alt) => {
    const daz = signed(az - centerAz) * Math.cos(rad((alt + centerAlt) / 2));
    return { x: width / 2 + daz * width / fov, y: height / 2 - (alt - centerAlt) * height / vFov };
  };
  const line = (points, color, dash = []) => {
    ctx.beginPath(); ctx.setLineDash(dash); let started = false;
    points.forEach(p => { const xy = project(p.az, p.alt); if (!started) { ctx.moveTo(xy.x, xy.y); started = true; } else ctx.lineTo(xy.x, xy.y); });
    ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
  };
  if (state.layers.milkyway) {
    ctx.beginPath();
    for (let az = 0; az <= 360; az += 8) {
      const altitude = 17 + 12 * Math.sin(rad(az * 1.5 + 15)) + 7 * Math.sin(rad(az * 3.2));
      const xy = project(az, altitude); if (az === 0) ctx.moveTo(xy.x, xy.y); else ctx.lineTo(xy.x, xy.y);
    }
    ctx.closePath(); ctx.fillStyle = "rgba(90,115,140,.10)"; ctx.fill();
    line(Array.from({ length: 46 }, (_, i) => { const az = i * 8; return { az, alt: 17 + 12 * Math.sin(rad(az * 1.5 + 15)) }; }), "rgba(126,161,188,.27)", [3, 5]);
  }
  if (state.layers.horizon) {
    line(Array.from({ length: 73 }, (_, i) => ({ az: i * 5, alt: 0 })), "rgba(136,201,149,.85)");
    ctx.fillStyle = "rgba(68,120,87,.09)"; const y = project(centerAz, 0).y; ctx.fillRect(0, y, width, height - y);
  }
  if (state.layers.altaz) {
    for (let a = -30; a <= 75; a += 15) line(Array.from({ length: 37 }, (_, i) => ({ az: i * 10, alt: a })), "rgba(136,201,149,.20)", [2, 5]);
    for (let az = 0; az < 360; az += 30) line(Array.from({ length: 19 }, (_, i) => ({ az, alt: i * 5 - 10 })), "rgba(136,201,149,.20)", [2, 5]);
  }
  if (state.layers.eqgrid || state.layers.equator) {
    const coords = [];
    for (let ra = 0; ra <= 24; ra += .25) coords.push(equatorialToHorizontal(ra, 0, date, place));
    line(coords, "rgba(98,198,217,.8)", state.layers.equator ? [] : [2, 4]);
    if (state.layers.eqgrid) for (let dec = -60; dec <= 60; dec += 30) {
      line(Array.from({ length: 49 }, (_, i) => equatorialToHorizontal(i / 2, dec, date, place)), "rgba(98,198,217,.22)", [2, 5]);
    }
  }
  if (state.layers.ecliptic) {
    line(Array.from({ length: 97 }, (_, i) => {
      const lambda = i * 3.75, eps = 23.4393;
      const ra = Math.atan2(Math.sin(rad(lambda)) * Math.cos(rad(eps)), Math.cos(rad(lambda)));
      const dec = Math.asin(Math.sin(rad(eps)) * Math.sin(rad(lambda)));
      return equatorialToHorizontal(wrap(deg(ra)) / 15, deg(dec), date, place);
    }), "rgba(230,178,79,.9)", [5, 3]);
  }
  if (state.layers.meridian) line([{ az: 0, alt: -10 }, { az: 0, alt: 90 }, { az: 180, alt: -10 }], "rgba(136,201,149,.6)", [4, 3]);
  if (state.layers.poles) {
    for (const dec of [-90, 90]) {
      const p = equatorialToHorizontal(0, dec, date, place), xy = project(p.az, p.alt);
      ctx.strokeStyle = "#88c995"; ctx.beginPath(); ctx.arc(xy.x, xy.y, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#88c995"; ctx.fillText(dec > 0 ? "NCP" : "SCP", xy.x + 7, xy.y - 5);
    }
  }
  for (let az = 0; az < 360; az += 45) {
    const xy = project(az, 0); if (xy.x >= 0 && xy.x < width) {
      ctx.fillStyle = "#85c392"; ctx.font = "12px monospace"; ctx.fillText(["N","NE","E","SE","S","SW","W","NW"][az / 45], xy.x + 3, project(az, 0).y - 4);
    }
  }
  const starLimit = Math.max(0, state.magnitude - (state.bortle - 1) * .58);
  const visibleStars = [];
  if (state.type === "all" || state.type === "star") {
    for (const star of state.stars) {
      const mag = Number(star.magnitude);
      if (mag > starLimit || (state.constellation !== "all" && star.constellation !== state.constellation)) continue;
      const pos = fixedCoordinates(star, date, place); if (state.above && pos.alt <= 0) continue;
      const xy = project(pos.az, pos.alt); if (xy.x < 0 || xy.x > width || xy.y < 0 || xy.y > height) continue;
      visibleStars.push({ star, pos, xy, mag });
    }
  }
  if (state.layers.constellations) {
    ctx.beginPath();
    for (const [from, to] of constellationFigureLines(date, place)) {
      const a = project(from.az, from.alt), b = project(to.az, to.alt);
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
    }
    ctx.strokeStyle = "rgba(240,243,244,.42)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.fillStyle = "#f0f3f4";
  for (const item of visibleStars) {
    const size = clamp(2.6 - item.mag * .23, .65, 3.6);
    ctx.beginPath(); ctx.arc(item.xy.x, item.xy.y, size, 0, Math.PI * 2); ctx.fill();
    if (state.layers.labels && item.mag < 1.2 && item.star.name) {
      ctx.font = "12px monospace"; ctx.fillStyle = "#e5e9ea"; ctx.fillText(item.star.name, item.xy.x + size + 3, item.xy.y - 2); ctx.fillStyle = "#f0f3f4";
    }
    item.objName = item.star.name || item.star.designation || `HIP ${item.star.hipparcos_id}`;
    if (!secondary) pickPoints.push({ x: item.xy.x, y: item.xy.y, r: Math.max(5, size + 2), item });
  }
  if (state.type === "all" || state.type === "messier") {
    for (const obj of state.messier) {
      if (state.constellation !== "all" && obj.constellation !== state.constellation) continue;
      const pos = equatorialToHorizontal(parseRa(obj.ra), parseDec(obj.dec), date, place);
      if (state.above && pos.alt <= 0) continue;
      const xy = project(pos.az, pos.alt); if (xy.x < 0 || xy.x > width || xy.y < 0 || xy.y > height) continue;
      ctx.strokeStyle = "#b887be"; ctx.beginPath(); ctx.arc(xy.x, xy.y, 4, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xy.x - 3, xy.y); ctx.lineTo(xy.x + 3, xy.y); ctx.moveTo(xy.x, xy.y - 3); ctx.lineTo(xy.x, xy.y + 3); ctx.stroke();
      if (state.layers.labels && Number(obj.mag) < 6.5) { ctx.fillStyle = "#d591dc"; ctx.font = "12px monospace"; ctx.fillText(obj.messier, xy.x + 6, xy.y - 4); }
      if (!secondary) pickPoints.push({ x: xy.x, y: xy.y, r: 7, item: { name: obj.messier, type: "messier", pos, magnitude: Number(obj.mag), constellation: obj.constellation } });
    }
  }
  if (state.type === "all" || state.type === "planet") {
    const celestial = ["Sun", "Moon", ...BODY_NAMES];
    for (const name of celestial) {
      const pos = bodyCoordinates(name, date, place); if (!pos || (state.above && pos.alt <= 0)) continue;
      const xy = project(pos.az, pos.alt); if (xy.x < -15 || xy.x > width + 15 || xy.y < -15 || xy.y > height + 15) continue;
      const color = name === "Sun" ? "#e6b24f" : name === "Moon" ? "#f5f1d5" : "#d591dc";
      ctx.fillStyle = color; ctx.strokeStyle = color;
      if (name === "Sun") { ctx.beginPath(); ctx.moveTo(xy.x, xy.y - 6); ctx.lineTo(xy.x + 6, xy.y); ctx.lineTo(xy.x, xy.y + 6); ctx.lineTo(xy.x - 6, xy.y); ctx.closePath(); ctx.fill(); }
      else if (name === "Moon") { ctx.beginPath(); ctx.arc(xy.x, xy.y, 5, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(xy.x, xy.y - 6); ctx.lineTo(xy.x + 6, xy.y + 5); ctx.lineTo(xy.x - 6, xy.y + 5); ctx.closePath(); ctx.fill(); }
      if (state.layers.labels) { ctx.font = "12px monospace"; ctx.fillText(name, xy.x + 7, xy.y - 6); }
      if (!secondary) pickPoints.push({ x: xy.x, y: xy.y, r: 9, item: { name, type: name === "Sun" || name === "Moon" ? name.toLowerCase() : "planet", pos, magnitude: BODY_MAG[name] ?? -12, constellation: "" } });
    }
  }
  if (state.trail.length) {
    ctx.strokeStyle = "#e6b24f"; ctx.setLineDash([3, 3]); ctx.beginPath();
    state.trail.forEach((point, i) => { const xy = project(point.az, point.alt); if (i) ctx.lineTo(xy.x, xy.y); else ctx.moveTo(xy.x, xy.y); });
    ctx.stroke(); ctx.setLineDash([]);
  }
  if (state.circleBinocular || state.circleEyepiece) {
    const center = { x: width / 2, y: height / 2 };
    for (const f of [state.circleBinocular ? 7 : 0, state.circleEyepiece ? 1 : 0]) if (f) {
      ctx.beginPath(); ctx.arc(center.x, center.y, width * (f / 2) / fov, 0, 2 * Math.PI);
      ctx.strokeStyle = "#d7dddf"; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  ctx.strokeStyle = "rgba(240,243,244,.18)"; ctx.beginPath(); ctx.moveTo(width / 2 - 7, height / 2); ctx.lineTo(width / 2 + 7, height / 2); ctx.moveTo(width / 2, height / 2 - 7); ctx.lineTo(width / 2, height / 2 + 7); ctx.stroke();
}
let pickPoints = [];
let skyDrag = null;
let skyClickSuppressed = false;
let skyDragFrame = 0;
function updateSkyDrag(event) {
  if (!skyDrag || skyDrag.pointerId !== event.pointerId) return;
  const dx = event.clientX - skyDrag.x, dy = event.clientY - skyDrag.y;
  if (!skyDrag.moved && Math.hypot(dx, dy) <= 3) return;
  skyDrag.moved = true;
  skyDrag.dx = dx;
  skyDrag.dy = dy;
  skyClickSuppressed = true;
  state.az = wrap(skyDrag.az - dx * state.fov / skyDrag.width / Math.max(.15, Math.cos(rad(skyDrag.alt))));
  state.alt = clamp(skyDrag.alt + dy * state.fov / skyDrag.width, -10, 90);
  $("#view-az").value = state.az.toFixed(1);
  $("#view-alt").value = state.alt.toFixed(1);
  if (state.splitLinked) { state.splitAz = state.az; state.splitAlt = state.alt; }
  $("#canvas-tooltip").hidden = true;
  const canvas = $("#sky");
  canvas.classList.add("is-dragging");
  if (!skyDragFrame) {
    skyDragFrame = requestAnimationFrame(() => {
      skyDragFrame = 0;
      if (skyDrag?.moved) canvas.style.transform = `translate3d(${skyDrag.dx}px, ${skyDrag.dy}px, 0)`;
    });
  }
}

function drawSplit() {
  const canvas = $("#sky-b"); if (!canvas || canvas.closest("[hidden]")) return;
  const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(rect.width * dpr), pixelHeight = Math.round(rect.height * dpr);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const place = state.splitPlace || state.place, date = state.splitTime || state.time;
  drawSkyCanvas(ctx, rect.width, rect.height, date, place,
    state.splitLinked ? state.az : state.splitAz,
    state.splitLinked ? state.alt : state.splitAlt, true,
    state.splitLinked ? state.fov : state.splitFov);
  const a = bodyCoordinates("Sun", state.time, state.place), b = bodyCoordinates("Sun", date, place);
  const moonA = bodyCoordinates("Moon", state.time, state.place), moonB = bodyCoordinates("Moon", date, place);
  const targetA = getCatalogObjectAt(state.selected, state.time, state.place);
  const targetB = getCatalogObjectAt(state.selected, date, place);
  $("#split-diff").textContent = `A ${state.place.name} ${fmtTime(state.time)}\nB ${place.name} ${fmtTime(date)}\n\nSun alt Δ ${(a.alt - b.alt).toFixed(1)}°\nMoon alt Δ ${(moonA.alt - moonB.alt).toFixed(1)}°\n${state.selected} alt Δ ${targetA && targetB ? `${(targetA.alt - targetB.alt).toFixed(1)}°` : "—"}\nLinked controls: ${state.splitLinked ? "ON" : "OFF"}\nTime rule: ${state.compareMode}\n\nCommand: animate loc bangkok,oslo hold 2s`;
}

function pickObject(event) {
  const canvas = event.currentTarget, rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  let best = null, distance = Infinity;
  for (const point of pickPoints) {
    const d = Math.hypot(point.x - x, point.y - y);
    if (d < point.r && d < distance) { best = point.item; distance = d; }
  }
  if (best) {
    state.selected = best.name; $("#target-input").value = best.name;
    $("#selection-readout").textContent = `${best.name} · ${best.pos.alt.toFixed(1)}° ALT · ${best.pos.az.toFixed(1)}° AZ · ${best.type.toUpperCase()}`;
    $("#selection-status").textContent = `TARGET ${best.name.toUpperCase()}`;
    if (state.inspect && $("#tooltip")) {
      const explain = event.shiftKey ? `${best.type} · J2000 catalog position precessed to date.` : event.altKey ? `target ${best.name}` : `Select ${best.name} · ${best.type} · alt ${best.pos.alt.toFixed(1)}° · az ${best.pos.az.toFixed(1)}°`;
      showCanvasTooltip(explain, x, y);
    } else $("#canvas-tooltip").hidden = true;
    renderObservation();
  } else {
    const fov = state.fov, dx = (x / rect.width - .5) * fov;
    const dy = (.5 - y / rect.height) * fov * rect.height / rect.width;
    state.az = wrap(state.az + dx / Math.cos(rad(state.alt)));
    state.alt = clamp(state.alt + dy, -10, 90);
    $("#view-az").value = state.az.toFixed(0); $("#view-alt").value = state.alt.toFixed(0); drawSky();
  }
}
function showCanvasTooltip(text, x, y) {
  const tip = $("#canvas-tooltip"); tip.textContent = text; tip.hidden = false;
  tip.style.left = `${Math.min(x + 10, $("#sky").clientWidth - 220)}px`;
  tip.style.top = `${Math.min(y + 10, $("#sky").clientHeight - 80)}px`;
}

function calculateTrail(name, days, stepHours, preset = "", startAt = state.time) {
  const start = new Date(startAt), samples = Math.ceil(days * 24 / stepHours);
  if (samples > 500) throw new Error("Trail capped at 500 samples. Increase the time step.");
  state.trail = []; state.trailName = name;
  for (let i = 0; i <= samples; i++) {
    const date = new Date(start.getTime() + i * stepHours * 3600000);
    const body = bodyCoordinates(name, date);
    let pos = body;
    if (!pos) {
      const star = state.stars.find(s => s.name.toLowerCase() === name.toLowerCase());
      if (star) pos = fixedCoordinates(star, date);
    }
    if (pos) state.trail.push({ az: pos.az, alt: pos.alt, date });
  }
  if (preset === "analemma") {
    state.trail = [];
    for (let d = 0; d <= 365; d += 7) {
      const date = new Date(start.getTime() + d * 86400000);
      const pos = bodyCoordinates("Sun", date); if (pos) state.trail.push({ az: pos.az, alt: pos.alt, date });
    }
  }
  logConsole(`Trail: ${name}, ${state.trail.length} samples${preset ? ` (${preset})` : ""}.`);
  drawSky();
}

function drawChart() {
  const canvas = $("#chart-canvas"); if (!canvas) return;
  const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) return;
  const dpr = devicePixelRatio || 1; canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
  const w = rect.width, h = rect.height, plot = { x: 42, y: 12, w: w - 56, h: h - 43 };
  ctx.fillStyle = "#171c20"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#465056"; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = plot.y + plot.h * i / 4; ctx.beginPath(); ctx.moveTo(plot.x, y); ctx.lineTo(plot.x + plot.w, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(plot.x, plot.y); ctx.lineTo(plot.x, plot.y + plot.h); ctx.lineTo(plot.x + plot.w, plot.y + plot.h); ctx.stroke();
  const kind = $("#chart-type").value;
  const sample = [];
  let title = "", unit = "", xLabel = "";
  if (kind === "altitude" || kind === "rise") {
    title = kind === "altitude" ? `${state.selected} ALTITUDE · NEXT 24 H` : "SUN / MOON ALTITUDE · NEXT 24 H";
    unit = "ALTITUDE °"; xLabel = "LOCAL TIME";
    const targetName = kind === "altitude" ? state.selected : "Sun";
    for (let i = 0; i <= 24; i++) {
      const date = new Date(state.time.getTime() + i * 3600000);
      const a = getCatalogObjectAt(targetName, date, state.place);
      const b = kind === "rise" ? bodyCoordinates("Moon", date) : null;
      sample.push({ x: i, y: a?.alt ?? -90, y2: b?.alt, date, label: `${fmtTime(date)} · ${targetName} ${a?.alt.toFixed(1)}°${b ? ` · Moon ${b.alt.toFixed(1)}°` : ""}` });
    }
  } else if (kind === "moon") {
    title = "MOON ILLUMINATION · 30 D"; unit = "ILLUMINATION %"; xLabel = "DAY";
    for (let i = 0; i <= 30; i++) {
      const date = new Date(state.time.getTime() + i * 86400000);
      const angle = Astronomy.MoonPhase(date), illumination = (1 - Math.cos(rad(angle))) / 2 * 100;
      sample.push({ x: i, y: illumination, date, label: `${fmtTime(date, true)} · ${illumination.toFixed(1)}% · phase ${angle.toFixed(1)}°` });
    }
  } else if (kind === "planet") {
    title = "PLANET DISTANCE / MAGNITUDE ESTIMATE · 1 Y"; unit = "DISTANCE AU"; xLabel = "DAY";
    for (let i = 0; i <= 24; i++) {
      const date = new Date(state.time.getTime() + i * 15 * 86400000);
      const pos = bodyCoordinates("Mars", date);
      const mag = BODY_MAG.Mars + 5 * Math.log10(Math.max(.01, pos?.dist || 1));
      sample.push({ x: i, y: pos?.dist ?? 1, y2: mag, date, label: `${fmtTime(date, true)} · Mars ${pos?.dist.toFixed(3)} AU · approx ${mag.toFixed(1)} mag` });
    }
  } else {
    title = "DAY LENGTH · 12 MONTHS"; unit = "SUN ABOVE HORIZON h"; xLabel = "MONTH";
    for (let i = 0; i < 12; i++) {
      const date = new Date(Date.UTC(state.time.getUTCFullYear(), i, 15, 12));
      const ev = dailyEvents(date);
      const hours = ev.sunRise && ev.sunSet ? (ev.sunSet - ev.sunRise) / 3600000 : 0;
      sample.push({ x: i + 1, y: hours, date, label: `${date.toLocaleString("en", { month: "short", timeZone: "UTC" })} · ${hours.toFixed(2)} h daylight` });
    }
  }
  const minY = kind === "altitude" || kind === "rise" ? -90 : 0;
  const maxY = kind === "altitude" || kind === "rise" ? 90 : kind === "moon" ? 100 : kind === "daylength" ? 24 : Math.max(1, ...sample.map(p => p.y)) * 1.15;
  const mapX = i => plot.x + (sample.length > 1 ? i / (sample.length - 1) : 0) * plot.w;
  const mapY = value => plot.y + plot.h - ((value - minY) / (maxY - minY)) * plot.h;
  ctx.font = "12px monospace"; ctx.fillStyle = "#9da8ad";
  ctx.fillText(title, plot.x, 10); ctx.fillText(unit, 3, 10); ctx.fillText(xLabel, plot.x + plot.w - 60, h - 4);
  for (let i = 0; i <= 4; i++) {
    const value = maxY - (maxY - minY) * i / 4;
    ctx.fillText(value.toFixed(0), 5, plot.y + plot.h * i / 4 + 3);
  }
  chartPoints = sample.map((p, i) => ({ ...p, px: mapX(i), py: mapY(p.y) }));
  const drawSeries = (key, color) => {
    ctx.beginPath(); chartPoints.forEach((p, i) => { if (i) ctx.lineTo(p.px, mapY(p[key])); else ctx.moveTo(p.px, mapY(p[key])); });
    ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.stroke();
  };
  drawSeries("y", kind === "planet" ? "#d591dc" : kind === "moon" ? "#e6b24f" : "#62c6d9");
  if (sample.some(p => Number.isFinite(p.y2))) {
    const secondary = sample.filter(p => Number.isFinite(p.y2));
    const max2 = Math.max(...secondary.map(p => p.y2)), min2 = Math.min(...secondary.map(p => p.y2));
    const normalize = v => plot.y + plot.h - ((v - min2) / Math.max(1, max2 - min2)) * plot.h;
    ctx.beginPath(); chartPoints.forEach((p, i) => { if (!Number.isFinite(p.y2)) return; if (i) ctx.lineTo(p.px, normalize(p.y2)); else ctx.moveTo(p.px, normalize(p.y2)); });
    ctx.strokeStyle = kind === "rise" ? "#f0f3f4" : "#e6b24f"; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = kind === "rise" ? "#f0f3f4" : "#e6b24f"; ctx.fillText(kind === "rise" ? "Moon" : "Magnitude", plot.x + 5, plot.y + 13);
  }
  chartMeta = { plot, minY, maxY, kind };
  $("#chart-readout").textContent = `${title} · hover for values · click to jump to time`;
}
let chartPoints = [];
let chartMeta = null;
function getCatalogObjectAt(name, date, place) {
  const bodyName = ["Sun", "Moon", ...BODY_NAMES].find(n => n.toLowerCase() === name.toLowerCase());
  if (bodyName) {
    const c = bodyCoordinates(bodyName, date, place);
    return c ? { ...c, magnitude: BODY_MAG[bodyName] } : null;
  }
  const star = state.stars.find(s => s.name.toLowerCase() === name.toLowerCase());
  if (star) {
    const eq = precessJ2000(Number(star.right_ascension_hours), Number(star.declination_degrees), date);
    return equatorialToHorizontal(eq.ra, eq.dec, date, place);
  }
  const m = state.messier.find(o => o.messier.toLowerCase() === name.toLowerCase());
  return m ? equatorialToHorizontal(parseRa(m.ra), parseDec(m.dec), date, place) : null;
}

function showLesson(index) {
  const lesson = LESSONS[index]; if (!lesson) return;
  $("#lesson-select").value = String(index);
  $("#lesson-content").innerHTML = `<b>${lesson.title}</b><p>${lesson.text}</p><p><b>TRY IT:</b> ${lesson.task}</p><p><b>CHECK:</b> ${lesson.check}</p>`;
  state.selected = lesson.target; $("#target-input").value = lesson.target; updateAll();
  const quiz = [
    { q: "Which coordinate system is tied to your local horizon?", a: ["Equatorial", "Alt-azimuth", "Ecliptic"], correct: 1 },
    { q: "What makes stars appear to drift westward each night?", a: ["Earth's rotation", "Moon's orbit", "Precession"], correct: 0 },
    { q: "Which coordinate changes as a star crosses the sky?", a: ["Right ascension", "Declination", "Altitude"], correct: 2 },
    { q: "The ecliptic is closest to the path of the…", a: ["Moon's nodes", "Sun across the year", "Celestial pole"], correct: 1 },
    { q: "Ordinary lunar phases are caused mainly by…", a: ["Earth's shadow", "Changing Sun-Moon angle", "Clouds"], correct: 1 },
    { q: "Retrograde motion is a temporary apparent reversal caused by…", a: ["Line-of-sight orbital motion", "A planet stopping", "Earth's axis tilt"], correct: 0 },
    { q: "Precession slowly changes Earth's…", a: ["Rotation axis direction", "Orbiting speed", "Moon phase"], correct: 0 }
  ][index];
  $("#quiz-question").textContent = quiz.q;
  const answers = $("#quiz-answers"); answers.replaceChildren();
  quiz.a.forEach((answer, n) => {
    const button = document.createElement("button"); button.textContent = `${String.fromCharCode(65 + n)} · ${answer}`;
    button.dataset.command = `learn answer ${n}`; answers.append(button);
    Object.assign(button.dataset, { control: "", what: "Lesson quiz answer", astro: "Choose an answer to test the lesson concept; correct answers save local progress.", cmd: `learn answer ${n}` });
  });
  $("#quiz-result").textContent = "";
  $("#lesson-progress").textContent = `${state.progress.length} / ${LESSONS.length} complete`;
}
function checkLesson() {
  const index = Number($("#lesson-select").value);
  const lesson = LESSONS[index]; if (!lesson) return;
  const target = getCatalogObject(lesson.target);
  let success = false;
  if (index === 0) success = Boolean(target && Math.abs(target.alt - state.place.lat) < 20);
  else if (index === 1) success = state.time.getTime() - Date.now() > 5 * 3600000 || !state.live;
  else if (index === 2) success = Boolean(target && Number.isFinite(target.ra) && Number.isFinite(target.dec));
  else if (index === 3) success = state.layers.ecliptic && state.layers.equator;
  else if (index === 4) success = true;
  else if (index === 5) success = state.trail.length > 8;
  else success = state.time.getUTCFullYear() > 3000 || state.time.getUTCFullYear() < 0;
  if (success && !state.progress.includes(index)) {
    state.progress.push(index); state.progress.sort((a, b) => a - b);
    localStorage.setItem("skylab.progress", JSON.stringify(state.progress));
  }
  $("#lesson-progress").textContent = `${state.progress.length} / ${LESSONS.length} complete`;
  $("#quiz-result").textContent = success ? "TASK CHECK PASSED · lesson progress saved" : "Not yet. Try the task above and inspect the sky state.";
}
function answerQuiz(index) {
  const lessonIndex = Number($("#lesson-select").value);
  const correctAnswers = [1, 0, 2, 1, 1, 0, 0];
  if (Number(index) === correctAnswers[lessonIndex]) {
    if (!state.progress.includes(lessonIndex)) state.progress.push(lessonIndex);
    localStorage.setItem("skylab.progress", JSON.stringify(state.progress));
    $("#quiz-result").textContent = "CORRECT · saved to local progress";
  } else $("#quiz-result").textContent = "NOT QUITE · review the lesson and try again";
  $("#lesson-progress").textContent = `${state.progress.length} / ${LESSONS.length} complete`;
}

async function checkUpdate() {
  if (!("serviceWorker" in navigator)) { $("#offline-state").textContent = "Service worker unavailable in this browser context."; return; }
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) { $("#offline-state").textContent = "Offline cache will initialize after hosting on HTTPS or localhost."; return; }
    await registration.update();
    if (registration.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
    $("#offline-state").textContent = "Update checked. The current version is cached for offline use.";
    logConsole("Offline update check complete.");
  } catch (error) {
    $("#offline-state").textContent = `Update check failed: ${error.message}`;
    logConsole(`ERROR: offline update failed: ${error.message}`, "error");
  }
}

function showTooltip(element, event) {
  const tip = $("#tooltip"), label = element.dataset.what || element.dataset.tip;
  if (!tip || !label) return;
  let text = label;
  if (event?.shiftKey) text += `\nASTRONOMY: ${element.dataset.astro || "No astronomy note available."}`;
  else if (event?.altKey) text += `\nCOMMAND: ${element.dataset.cmd || "No command available."}`;
  else text += "\nShift+hover: astronomy · Alt+hover: command";
  tip.textContent = text; tip.hidden = false;
  const bounds = element.getBoundingClientRect();
  tip.style.left = `${Math.max(4, Math.min((event?.clientX || bounds.left) + 10, innerWidth - 310))}px`;
  tip.style.top = `${Math.max(4, Math.min((event?.clientY || bounds.bottom) + 8, innerHeight - 80))}px`;
}
function bindTooltips() {
  document.addEventListener("pointerover", event => {
    const el = event.target.closest("[data-control], [data-tip]");
    if (el) showTooltip(el, event);
  });
  document.addEventListener("pointermove", event => {
    const el = event.target.closest("[data-control], [data-tip]");
    if (el?.id === "sky" && skyDrag?.moved) { $("#tooltip").hidden = true; return; }
    if (el && !$("#tooltip").hidden) showTooltip(el, event);
  });
  document.addEventListener("pointerout", event => {
    if (event.target.closest("[data-control], [data-tip]")) $("#tooltip").hidden = true;
  });
  document.addEventListener("focusin", event => {
    const el = event.target.closest("[data-control]"); if (el) showTooltip(el, null);
  });
  document.addEventListener("focusout", () => { $("#tooltip").hidden = true; });
  document.addEventListener("keydown", event => {
    if (event.shiftKey || event.altKey) {
      const el = document.querySelector(":hover[data-control], :hover[data-tip]");
      if (el) showTooltip(el, event);
    }
  });
}

function applyLayout() {
  const layout = JSON.parse(localStorage.getItem("skylab.layout") || "{}");
  if (layout.left) {
    const rail = $("#left-rail");
    layout.left.forEach(id => { const el = $(`#${id}`); if (el) rail.append(el); });
  }
  if (layout.tabs) {
    const nav = $("#panel-tabs");
    layout.tabs.forEach(id => { const el = $(`[data-panel-button="${id}"]`); if (el) nav.append(el); });
  }
}
function persistLayout() {
  localStorage.setItem("skylab.layout", JSON.stringify({
    left: $$("#left-rail .module").map(el => el.id),
    tabs: $$("#panel-tabs [data-panel-button]").map(el => el.dataset.panelButton)
  }));
}
function bindDrag() {
  let dragging = "";
  document.addEventListener("dragstart", event => {
    const handle = event.target.closest(".drag-handle");
    const tab = event.target.closest("[data-panel-button]");
    dragging = handle?.closest(".module")?.id || tab?.dataset.panelButton || "";
    if (dragging) event.dataTransfer?.setData("text/plain", dragging);
  });
  document.addEventListener("dragover", event => {
    if (event.target.closest(".module, [data-panel-button]")) event.preventDefault();
  });
  document.addEventListener("drop", event => {
    const source = event.dataTransfer?.getData("text/plain") || dragging;
    const handle = event.target.closest(".module, [data-panel-button]");
    if (!source || !handle) return;
    event.preventDefault();
    const module = $(`#${source}`);
    if (module) {
      const item = module, target = handle.closest(".module");
      if (item && target && item !== target) target.before(item);
    } else {
      const item = $(`[data-panel-button="${source}"]`), target = handle.closest("[data-panel-button]");
      if (item && target && item !== target) target.before(item);
    }
    persistLayout();
  });
}

function bindControls() {
  document.addEventListener("change", event => {
    const control = event.target.closest("[data-control]");
    if (!control || control.type === "file") return;
    if (control.id === "log-note" || control.id === "command-input") return;
    if (control.id === "lesson-select") { showLesson(Number(control.value)); return; }
    if (control.id === "macro-select") { if (control.value) dispatch(`macro run ${control.value}`, true); return; }
    if (control.id === "chart-type") { dispatch(`chart ${control.value}`, true); return; }
    const value = control.type === "checkbox" ? (control.checked ? "on" : "off") : control.value;
    const command = control.dataset.cmd.replaceAll("{value}", value).replaceAll("{checked}", value);
    dispatch(command.replaceAll("{site}", $("#compare-site")?.value || "").replaceAll("{mode}", $("#compare-mode")?.value || ""), true);
  });
  document.addEventListener("input", event => {
    const control = event.target;
    if (control.id === "magnitude") { $("#mag-label").value = Number(control.value).toFixed(1); state.magnitude = Number(control.value); drawSky(); }
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-command]");
    if (!button) return;
    const command = button.dataset.command;
    if (button.id === "add-target") {
      const name = $("#target-input").value.trim();
      if (!name) { logConsole("Select a target first. Example: target Vega", "error"); return; }
      dispatch(`target ${name}`, true).then(() => dispatch("target add", true));
      return;
    }
    if (command === "console submit") {
      const value = $("#command-input").value; $("#command-input").value = ""; executeScript(value); return;
    }
    if (button.dataset.commandEcho) { dispatch(button.dataset.commandEcho, true); return; }
    dispatch(command, true);
  });
  $("#console-form").addEventListener("submit", event => { event.preventDefault(); const value = $("#command-input").value; $("#command-input").value = ""; executeScript(value); });
  $("#import-file").addEventListener("change", async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try {
      const text = await file.text();
      if (file.name.toLowerCase().endsWith(".csv")) {
        const rows = csvRows(text);
        state.logs.push(...rows.map(r => ({ utc: r.utc || new Date().toISOString(), target: r.target || "", site: r.site || "", lat: r.lat || "", lon: r.lon || "", note: r.note || "" })));
        localStorage.setItem("skylab.logs", JSON.stringify(state.logs)); logConsole(`Imported ${rows.length} log rows.`);
      } else {
        const data = JSON.parse(text);
        if (data.version !== 1 || typeof data.macros !== "object") throw new Error("Expected a version 1 script bundle with a macros object.");
        state.macros = { ...state.macros, ...data.macros }; localStorage.setItem("skylab.macros", JSON.stringify(state.macros)); renderMacros(); logConsole(`Imported ${Object.keys(data.macros).length} scripts.`);
      }
    } catch (error) { logConsole(`ERROR: import failed: ${error.message}`, "error"); }
    event.target.value = "";
  });
  const sky = $("#sky");
  sky.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    skyDrag = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      width: sky.getBoundingClientRect().width,
      az: state.az,
      alt: state.alt,
      dx: 0,
      dy: 0,
      moved: false
    };
    skyClickSuppressed = false;
    if (event.isTrusted && sky.setPointerCapture) sky.setPointerCapture(event.pointerId);
  });
  sky.addEventListener("pointerup", event => {
    if (skyDrag?.pointerId !== event.pointerId) return;
    updateSkyDrag(event);
    skyClickSuppressed = skyDrag.moved;
    skyDrag = null;
    cancelAnimationFrame(skyDragFrame);
    skyDragFrame = 0;
    drawSky();
    if (event.isTrusted && sky.hasPointerCapture?.(event.pointerId)) sky.releasePointerCapture(event.pointerId);
  });
  sky.addEventListener("pointercancel", event => {
    if (skyDrag?.pointerId !== event.pointerId) return;
    const moved = skyDrag.moved;
    skyClickSuppressed = false;
    skyDrag = null;
    cancelAnimationFrame(skyDragFrame);
    skyDragFrame = 0;
    if (moved) drawSky();
  });
  sky.addEventListener("lostpointercapture", event => {
    if (skyDrag?.pointerId !== event.pointerId) return;
    const moved = skyDrag.moved;
    skyClickSuppressed = false;
    skyDrag = null;
    cancelAnimationFrame(skyDragFrame);
    skyDragFrame = 0;
    if (moved) drawSky();
  });
  sky.addEventListener("click", event => {
    if (skyClickSuppressed) {
      skyClickSuppressed = false;
      event.preventDefault();
      return;
    }
    pickObject(event);
  });
  $("#sky").addEventListener("pointermove", event => {
    const rect = $("#sky").getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
    if (skyDrag?.pointerId === event.pointerId) {
      updateSkyDrag(event);
      if (skyDrag.moved) return;
    }
    let best = null, dist = Infinity;
    for (const point of pickPoints) { const d = Math.hypot(point.x - x, point.y - y); if (d < point.r && d < dist) { best = point.item; dist = d; } }
    if (best) showCanvasTooltip(`${best.name} · ${best.type} · ${best.pos.alt.toFixed(1)}° alt / ${best.pos.az.toFixed(1)}° az${event.shiftKey ? "\nJ2000 catalog coordinates are precessed to date." : event.altKey ? `\ntarget ${best.name}` : ""}`, x, y);
    else {
      const az = wrap(state.az + (x / rect.width - .5) * state.fov / Math.cos(rad(state.alt)));
      const alt = state.alt + (.5 - y / rect.height) * state.fov * rect.height / rect.width;
      showCanvasTooltip(`${az.toFixed(1)}° az · ${alt.toFixed(1)}° alt${event.shiftKey ? "\nLocal horizon coordinates; altitude is measured from the horizon." : event.altKey ? "\nview az <degrees> · view alt <degrees>" : ""}`, x, y);
    }
  });
  $("#sky").addEventListener("pointerleave", () => { $("#canvas-tooltip").hidden = true; });
  $("#chart-canvas").addEventListener("pointermove", event => {
    if (!chartMeta) return;
    const rect = event.currentTarget.getBoundingClientRect(), x = event.clientX - rect.left;
    const point = chartPoints.reduce((best, p) => Math.abs(p.px - x) < Math.abs(best.px - x) ? p : best, chartPoints[0]);
    if (point) $("#chart-readout").textContent = point.label;
  });
  $("#chart-canvas").addEventListener("click", event => {
    if (!chartMeta || !chartPoints.length) return;
    const rect = event.currentTarget.getBoundingClientRect(), x = event.clientX - rect.left;
    const point = chartPoints.reduce((best, p) => Math.abs(p.px - x) < Math.abs(best.px - x) ? p : best, chartPoints[0]);
    if (point?.date) { state.time = new Date(point.date); state.live = false; updateAll(); }
  });
  $("#tutorial-dialog").addEventListener("click", event => { if (event.target === $("#tutorial-dialog")) dispatch("tutorial skip", true); });
  $("#command-input").addEventListener("keydown", event => {
    if (event.key === "Tab") {
      event.preventDefault();
      const start = event.currentTarget.selectionStart, text = event.currentTarget.value.slice(0, start);
      const word = text.split(/\s/).at(-1).toLowerCase();
      const choices = ["help", "explain", "time", "place", "panel", "layer", "filter", "target", "trail", "chart", "observe", "learn", "animate", "repeat", "for", "wait", "macro", "share", "log", "scripts", "stop"];
      const match = choices.find(x => x.startsWith(word));
      if (match) { event.currentTarget.value = text.slice(0, -word.length) + match + event.currentTarget.value.slice(start); event.currentTarget.setSelectionRange(start + match.length - word.length, start + match.length - word.length); }
    }
  });
}

function bindKeyboard() {
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const editing = event.target.matches("input,textarea,select,[contenteditable=true]");
    if (event.key === "Escape") {
      if (editing) event.target.blur();
      dispatch("stop", false); $("#tooltip").hidden = true; $("#canvas-tooltip").hidden = true;
      return;
    }
    if (editing) return;
    if (event.key === "/") { event.preventDefault(); setPanel("console"); $("#command-input").focus(); }
    else if (event.key === "?") { dispatch("inspect toggle", true); }
    else if (/^[1-6]$/.test(event.key)) setPanel(["planets", "observe", "learn", "charts", "console", "help"][Number(event.key) - 1]);
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight") dispatch(`time ${event.key === "ArrowLeft" ? "-1h" : "+1h"}`, true);
  });
}

function setHourLabel() {
  const label = $("#moon-phase"); if (label) label.dataset.tip = "Moon phase, fraction illuminated and calculated ecliptic elongation";
}
function validateInterface() {
  const controls = $$("[data-control]");
  const failures = [];
  controls.forEach(el => {
    if (!el.dataset.what || !el.dataset.astro || !el.dataset.cmd) failures.push(`${el.tagName.toLowerCase()}#${el.id || "(no id)"} missing tooltip data`);
  });
  $$("button").forEach(el => {
    if (!el.dataset.command) failures.push(`button "${el.textContent.trim()}" missing command`);
  });
  $("#engine-state").textContent = Astronomy ? "READY" : "MISSING";
  $("#catalog-state").textContent = `${state.stars.length.toLocaleString()} STARS / ${state.messier.length} MESSIER`;
  $("#script-state").textContent = failures.length ? `${failures.length} UI ERRORS` : "IDLE";
  if (failures.length) logConsole(`UI validation failed:\n${failures.join("\n")}`, "error");
  return failures;
}
async function loadData() {
  if (!Astronomy) throw new Error("Astronomy Engine failed to load from vendor/astronomy.browser.min.js");
  const [stars, messier] = await Promise.all([fetch("data/stars.csv"), fetch("data/messier.csv")]);
  if (!stars.ok || !messier.ok) throw new Error(`Catalog load failed (${stars.status}/${messier.status}). Run from localhost or GitHub Pages; file:// blocks local catalog fetch.`);
  state.stars = csvRows(await stars.text()).filter(row => Number.isFinite(Number(row.right_ascension_hours)) && Number.isFinite(Number(row.declination_degrees)) && Number.isFinite(Number(row.magnitude)));
  state.messier = csvRows(await messier.text());
  eventCache.clear();
  const constellations = [...new Set(state.stars.map(s => s.constellation).filter(Boolean))].sort();
  const select = $("#const-filter"); constellations.forEach(code => select.add(new Option(code, code)));
  $("#engine-state").textContent = "READY"; $("#catalog-state").textContent = `${state.stars.length.toLocaleString()} STARS / ${state.messier.length} MESSIER`;
}
function syncControls() {
  for (const [key, checked] of Object.entries(state.layers)) {
    const input = $(`[data-layer="${key}"]`); if (input) input.checked = checked;
  }
  $("#latitude").value = state.place.lat; $("#longitude").value = state.place.lon;
  $("#utc-offset").value = state.place.offsetHours ?? (zoneOffsetMinutes(state.time, state.place.zone) / 60).toFixed(2);
  $("#city").value = state.cityKey; $("#sim-time").value = localDateTime(state.time);
  $("#sim-rate").value = String(state.rate); $("#refraction").value = state.refraction;
  $("#magnitude").value = state.magnitude; $("#mag-label").value = state.magnitude.toFixed(1);
  $("#object-filter").value = state.type; $("#const-filter").value = state.constellation;
  $("#above-only").checked = state.above; $("#bortle").value = String(state.bortle); $("#optics").value = state.optics;
  $("#view-az").value = state.az; $("#view-alt").value = state.alt; $("#fov").value = state.fov;
  $("#target-input").value = state.selected; $("#compare-site").value = state.compareKey; $("#compare-mode").value = state.compareMode;
  $("#split-wrap").hidden = !state.split;
  document.body.classList.toggle("night-vision", state.night);
  $("#trail-start").value = state.trailStart ? localDateTime(state.trailStart) : "";
  $("#trail-end").value = state.trailEnd ? localDateTime(state.trailEnd) : "";
}
function initStorage() {
  try {
    const stored = JSON.parse(localStorage.getItem("skylab.state") || "null");
    if (stored) {
      state.az = stored.az ?? state.az; state.alt = stored.alt ?? state.alt; state.fov = stored.fov ?? state.fov;
      state.rate = stored.rate ?? state.rate; state.night = stored.night ?? state.night;
      state.layers = { ...state.layers, ...stored.layers };
      if (CITIES[stored.cityKey]) setPlace(stored.cityKey);
      else if (stored.cityKey === "custom" && Number.isFinite(stored.lat) && Number.isFinite(stored.lon)) {
        state.cityKey = "custom"; state.place = { name: "Custom site", lat: stored.lat, lon: stored.lon, zone: "UTC", offsetHours: stored.offsetHours };
      }
      if (stored.time && !stored.live) { state.time = new Date(stored.time); state.live = false; }
      if (stored.panel) state.panel = stored.panel;
    }
  } catch (error) { logConsole(`Saved state could not be read: ${error.message}`, "error"); }
  window.addEventListener("beforeunload", () => localStorage.setItem("skylab.state", JSON.stringify({
    az: state.az, alt: state.alt, fov: state.fov, rate: state.rate, night: state.night,
    layers: state.layers, cityKey: state.cityKey, lat: state.place.lat, lon: state.place.lon, offsetHours: state.place.offsetHours,
    time: state.time.toISOString(), live: state.live, panel: state.panel
  })));
  if (state.night) document.body.classList.add("night-vision");
  if (state.targets.length) renderTargets();
  renderMacros();
}
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) { $("#offline-state").textContent = "Service workers are unavailable in this browser."; return; }
  navigator.serviceWorker.register("sw.js").then(registration => {
    $("#offline-state").textContent = `Offline cache ready · ${registration.active ? "active" : "installing"} · v1.0.6`;
    navigator.serviceWorker.addEventListener("controllerchange", () => location.reload());
  }).catch(error => {
    $("#offline-state").textContent = `Offline setup failed: ${error.message}`;
    logConsole(`ERROR: service worker registration failed: ${error.message}`, "error");
  });
}
function layoutReport() {
  const mobile = innerWidth <= 760;
  const selectors = mobile
    ? ["#statusbar", "#sky-area", "#panel-tabs", ".mobile-active"]
    : ["#statusbar", "#left-rail", "#sky-area", "#right-rail", "#footer"];
  const rects = selectors.map(selector => {
    const element = $(selector);
    if (!element) return null;
    const rect = element.getBoundingClientRect();
    return { element, left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height };
  }).filter(r => r && r.width > 0 && r.height > 0);
  const within = rects.every(r => r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1);
  let noMajorOverlap = true;
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) noMajorOverlap = false;
  }
  return {
    within,
    noMajorOverlap,
    noDocumentScroll: document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight
      && document.body.scrollWidth <= innerWidth && document.body.scrollHeight <= innerHeight
  };
}

async function init() {
  initStorage(); applyLayout(); bindControls(); bindTooltips(); bindKeyboard(); bindDrag();
  $("#sim-time").value = localDateTime(state.time);
  $("#latitude").value = state.place.lat; $("#longitude").value = state.place.lon;
  $("#city").value = state.cityKey; $("#view-az").value = state.az; $("#view-alt").value = state.alt; $("#fov").value = state.fov;
  $("#magnitude").value = state.magnitude; $("#mag-label").value = state.magnitude.toFixed(1);
  $("#lesson-select").replaceChildren(...LESSONS.map((lesson, i) => new Option(`${i + 1} · ${lesson.title}`, String(i))));
  for (const button of $$("[data-panel-button]")) button.draggable = true;
  try { await loadData(); }
  catch (error) { $("#catalog-state").textContent = "LOAD ERROR"; logConsole(`ERROR: ${error.message}`, "error"); }
  readShareState();
  renderTargets(); renderMacros(); showLesson(Number($("#lesson-select").value)); setHourLabel(); syncControls(); updateAll(); validateInterface();
  setPanel(state.panel);
  registerServiceWorker();
  window.addEventListener("resize", () => { drawSky(); if (state.panel === "charts") drawChart(); });
  window.addEventListener("hashchange", readShareState);
  if (!localStorage.getItem("skylab.tutorial")) $("#tutorial-dialog").showModal();
  let lastWall = Date.now();
  setInterval(() => {
    const now = Date.now(), elapsed = now - lastWall; lastWall = now;
    if (state.live) state.time = new Date();
    else if (state.rate > 0) state.time = new Date(state.time.getTime() + elapsed * state.rate);
    updateAll();
  }, 1000);
}

window.SkyLabTest = { state, bodyCoordinates, dailyEvents, fmtTime, dispatch, executeScript, updateAll, validateInterface, layoutReport, getCatalogObject, constellationFigureLines };
init();
