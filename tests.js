const results = document.querySelector("#results");
const summary = document.querySelector("#summary");
const frame = document.querySelector("#app-frame");
const RAD = Math.PI / 180;
const references = {
  date: new Date("2024-06-21T00:00:00Z"),
  observer: { lat: 40.7128, lon: -74.0060, zone: "America/New_York" },
  bodies: [
    { name: "Sun", id: Astronomy.Body.Sun, ra: 89.771083, dec: 23.435778, tolerance: 0.2 },
    { name: "Moon", id: Astronomy.Body.Moon, ra: 255.084417, dec: -27.291000, tolerance: 1.3 },
    { name: "Mars", id: Astronomy.Body.Mars, ra: 36.337500, dec: 13.308667, tolerance: 0.2 }
  ],
  events: {
    sunRise: { label: "Sun rise", value: "05:25", tolerance: 12 },
    sunSet: { label: "Sun set", value: "20:31", tolerance: 12 },
    moonRise: { label: "Moon rise", value: "20:49", tolerance: 20 },
    moonSet: { label: "Moon set", value: "04:30", tolerance: 20 },
    civilDawn: { label: "Civil twilight dawn", value: "04:52", tolerance: 12 },
    civilDusk: { label: "Civil twilight dusk", value: "21:04", tolerance: 12 },
    nauticalDawn: { label: "Nautical twilight dawn", value: "04:09", tolerance: 12 },
    nauticalDusk: { label: "Nautical twilight dusk", value: "21:47", tolerance: 12 },
    astroDawn: { label: "Astronomical twilight dawn", value: "03:19", tolerance: 12 },
    astroDusk: { label: "Astronomical twilight dusk", value: "22:37", tolerance: 12 }
  }
};

function assert(condition, message) {
  const li = document.createElement("li"); li.className = condition ? "pass" : "fail";
  li.textContent = `${condition ? "PASS" : "FAIL"} · ${message}`; results.append(li);
  return condition;
}
function degDifference(a, b) { return Math.abs(((a - b + 540) % 360) - 180); }
function minuteOfDay(hhmm) {
  const [hours, minutes] = hhmm.split(":").map(Number);
  return hours * 60 + minutes;
}
function nearTime(actual, expected) {
  if (!actual) return false;
  const formatted = new Intl.DateTimeFormat("en-GB", { timeZone: references.observer.zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(actual);
  const difference = Math.abs(minuteOfDay(formatted) - minuteOfDay(expected));
  return Math.min(difference, 1440 - difference);
}
async function waitForApp() {
  for (let i = 0; i < 80; i++) {
    try {
      const api = frame.contentWindow.SkyLabTest;
      if (api && api.state.stars.length > 1000 && api.state.messier.length >= 110) return api;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("App/catalog did not become ready in 20 seconds.");
}

async function run() {
  let failures = 0;
  let phase = "loading application";
  const check = (condition, label) => { if (!assert(condition, label)) failures++; };
  try {
    const app = await waitForApp();
    phase = "configuring fixture";
    const win = frame.contentWindow;
    const appDate = new win.Date(references.date.getTime());
    app.state.place = { name: "New York", ...references.observer };
    app.state.cityKey = "newyork"; app.state.time = appDate; app.state.live = false; app.state.selected = "Sun";
    const obs = new win.Astronomy.Observer(0, 0, 0);
    phase = "comparing ephemeris";
    for (const reference of references.bodies) {
      const result = win.Astronomy.Equator(reference.id, appDate, obs, false, false);
      const raError = degDifference(result.ra * 15, reference.ra);
      const decError = Math.abs(result.dec - reference.dec);
      check(raError <= reference.tolerance && decError <= reference.tolerance,
        `${reference.name} J2000 RA/Dec vs JPL Horizons (ΔRA ${raError.toFixed(3)}°, ΔDec ${decError.toFixed(3)}°)`);
    }

    const fullMoon = win.Astronomy.SearchMoonPhase(180, new win.Date("2024-06-21T00:00:00Z"), 2);
    const fullMoonUtc = new win.Date("2024-06-22T01:08:00Z");
    check(fullMoon && Math.abs(fullMoon.date - fullMoonUtc) < 10 * 60000,
      "Full Moon time vs USNO 2024-06-21 21:08 EDT (≤10 min)");

    phase = "checking rise, set and twilight";
    const localDate = new win.Date("2024-06-21T16:00:00Z");
    const events = app.dailyEvents(localDate);
    for (const [key, reference] of Object.entries(references.events)) {
      let actual;
      if (key === "sunRise" || key === "sunSet" || key === "moonRise" || key === "moonSet") actual = events[key];
      else {
        const twilightIndex = key.startsWith("civil") ? 0 : key.startsWith("nautical") ? 1 : 2;
        actual = key.endsWith("Dawn") ? events.twilight[twilightIndex].dawn : events.twilight[twilightIndex].dusk;
      }
      const delta = actual ? nearTime(actual, reference.value) : Infinity;
      check(delta <= reference.tolerance, `${reference.label} vs USNO (Δ ${Number.isFinite(delta) ? delta : "no event"} min)`);
    }

    phase = "auditing controls and catalogs";
    const doc = frame.contentDocument;
    const invalidControl = [...doc.querySelectorAll("[data-control]")].find(el => !el.dataset.what || !el.dataset.astro || !el.dataset.cmd);
    const missingButton = [...doc.querySelectorAll("button")].find(el => !el.dataset.command);
    check(!invalidControl, `All ${doc.querySelectorAll("[data-control]").length} controls have identity, astronomy and command tooltips`);
    check(!missingButton, `All ${doc.querySelectorAll("button").length} buttons map to a command`);
    check(doc.querySelector("#engine-state").textContent === "READY" && app.state.stars.length > 8000 && app.state.messier.length === 110,
      `Bundled ephemeris and catalogs loaded (${app.state.stars.length} stars; ${app.state.messier.length} Messier rows)`);
    check(app.constellationFigureLines(app.state.time, app.state.place).length >= 40,
      "Constellation layer resolves and draws the bundled star-figure segments");

    phase = "testing responsive layout";
    for (const size of [{ w: 1280, h: 720 }, { w: 1920, h: 1080 }, { w: 390, h: 844 }]) {
      frame.style.width = `${size.w}px`; frame.style.height = `${size.h}px`;
      await new Promise(resolve => setTimeout(resolve, 150));
      const layout = win.SkyLabTest.layoutReport();
      check(layout.within && layout.noMajorOverlap && layout.noDocumentScroll,
        `No page overflow or major panel overlap at ${size.w}×${size.h}`);
    }

    phase = "testing sky drag";
    const canvas = doc.querySelector("#sky");
    const startAz = app.state.az, startAlt = app.state.alt;
    const rect = canvas.getBoundingClientRect();
    const pointer = (type, x, y) => canvas.dispatchEvent(new win.PointerEvent(type, {
      bubbles: true, pointerId: 7, button: 0, clientX: rect.left + x, clientY: rect.top + y
    }));
    pointer("pointerdown", rect.width / 2, rect.height / 2);
    pointer("pointermove", rect.width / 2 + 24, rect.height / 2 + 12);
    pointer("pointerup", rect.width / 2 + 24, rect.height / 2 + 12);
    check(app.state.az !== startAz || app.state.alt !== startAlt, "Dragging the sky updates its pointing direction");
    const tooltip = doc.querySelector("#tooltip"), control = doc.querySelector("#view-az");
    control.dispatchEvent(new win.PointerEvent("pointerover", { bubbles: true, clientX: 20, clientY: 20 }));
    check(!tooltip.hidden && tooltip.textContent.startsWith("View azimuth"), "Hovering a sky control displays its tooltip");
  } catch (error) {
    failures++; assert(false, `Test setup error during ${phase}: ${error?.message || String(error)}`);
  }
  summary.textContent = failures ? `${failures} test(s) failed.` : "All source-backed astronomy and interface checks passed.";
  summary.className = failures ? "fail" : "pass";
}

run();
