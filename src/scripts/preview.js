// "See it on your iPod": draws the chosen iPod with a firmware's real screens.
// The address (?ipod=…&fw=…) says what to show, so a view can be shared.
const $ = (id) => document.getElementById(id);
const data = JSON.parse($("pv-data").textContent);
const KEY = "cwf-device"; // the iPod picked on the home page
const store = {
  get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
  set: (v) => { try { localStorage.setItem(KEY, v); } catch { /* private window */ } },
};
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};

const ids = Object.keys(data.devices);
const looksOn = (device) => data.devices[device].looks;
const lookOf = (device, fw) => looksOn(device).find((l) => l.id === fw);

const params = new URLSearchParams(location.search);
const asked = params.get("ipod");
const saved = asked || store.get();
const state = { device: ids.includes(saved) ? saved : null, fw: params.get("fw"), shot: 0, finish: {} };
// An iPod named in the link counts as picked, as it does on the home page, so
// the listing offers the right file.
if (ids.includes(asked)) store.set(asked);
const wantedFw = data.firmwares[state.fw] ? state.fw : null;

// Someone arriving from a listing wants that firmware, so if their iPod has no
// picture of it, show an iPod that does and say so.
if (wantedFw && !(state.device && lookOf(state.device, wantedFw))) {
  const other = ids.includes("ipod-classic") && lookOf("ipod-classic", wantedFw) ? "ipod-classic" : ids.find((d) => lookOf(d, wantedFw));
  if (other) {
    if (data.names[saved]) note(`There’s no picture of ${data.firmwares[wantedFw].name} on the ${data.names[saved]}, so here it is on the ${data.devices[other].name}.`);
    state.device = other;
  }
} else if (!state.device && data.names[saved]) {
  note(`No firmware has a real screen to show for the ${data.names[saved]} yet. Here’s another iPod instead.`);
}
state.device ||= ids.includes("ipod-classic") ? "ipod-classic" : ids[0];
// An iPod the page chose by itself stays out of the address, or a reload would
// take it for the visitor's own pick.
let picked = state.device === saved;

function note(text) {
  $("pv-note").textContent = text;
  $("pv-note").hidden = !text;
}

/** Sets an iPod drawing's measurements (millimeters) and colors. */
function dress(node, device) {
  const b = data.devices[device].body;
  const [, body, wheel, hub, ink] = b.finishes[state.finish[device] || 0];
  const vars = {
    w: b.w, h: b.h, r: b.r, sw: b.screen[0], sh: b.screen[1], st: b.top, wd: b.wheel, wt: b.wheelTop, hd: b.hub,
    kt: b.keys?.top || 0, kd: b.keys?.d || 0, body, wheel, hub, mark: ink,
  };
  for (const [k, v] of Object.entries(vars)) node.style.setProperty(`--${k}`, v);
  node.classList.toggle("has-keys", !!b.keys);
}

function drawDevice() {
  const d = data.devices[state.device];
  document.querySelectorAll("#pv-devices [data-device]").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.device === state.device)));
  if (!lookOf(state.device, state.fw)) state.fw = d.looks[0].id;

  $("pv-finishes").hidden = d.body.finishes.length < 2;
  $("pv-finishes").replaceChildren(
    ...d.body.finishes.map(([name, body], i) => {
      const b = el("button", { type: "button", title: name, ariaLabel: name, ariaPressed: String(i === (state.finish[state.device] || 0)) });
      b.style.background = body;
      b.addEventListener("click", () => {
        state.finish[state.device] = i;
        [...$("pv-finishes").children].forEach((x, j) => (x.ariaPressed = String(i === j)));
        dressAll();
      });
      return b;
    })
  );

  $("pv-lineup-title").textContent = `${d.looks.length === 1 ? "One" : d.looks.length} to see on the ${d.short}`;
  $("pv-row").replaceChildren(
    ...d.looks.map((look) => {
      const mini = el("span", { className: "pv-ipod pv-mini" },
        el("span", { className: "pv-screen" }, el("img", { src: look.shots[0].src, alt: "", loading: "lazy" })),
        el("span", { className: "pv-keys" }, el("i"), el("i"), el("i"), el("i")),
        el("span", { className: "pv-wheel" }, el("span", { className: "pv-hub" })));
      const b = el("button", { type: "button", className: "pv-pick" }, mini, el("strong", { textContent: data.firmwares[look.id].name }));
      if (d.partial.includes(look.id)) b.append(el("small", { textContent: "Partly works" }));
      b.dataset.fw = look.id;
      b.addEventListener("click", () => {
        state.fw = look.id;
        state.shot = 0;
        note("");
        drawFirmware();
      });
      return b;
    })
  );

  $("pv-missing").hidden = !d.missing.length;
  $("pv-missing-text").textContent = `Also made for the ${d.short}, but without a real screen we can show on it yet:`;
  $("pv-missing-list").replaceChildren(...d.missing.map((id) => el("a", { className: "chip", href: data.firmwares[id].path, textContent: data.firmwares[id].name })));
  dressAll();
  drawFirmware();
}

const dressAll = () => document.querySelectorAll(".pv-ipod").forEach((n) => dress(n, state.device));

function drawFirmware() {
  const f = data.firmwares[state.fw];
  const look = lookOf(state.device, state.fw);
  const [w, h] = data.devices[state.device].body.lcd;
  document.querySelectorAll("#pv-row .pv-pick").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.fw === state.fw)));
  $("pv-maker").textContent = f.maker;
  $("pv-status").textContent = f.ripeness;
  $("pv-status").className = `pill pill-${f.status}`;
  $("pv-name").textContent = f.name;
  $("pv-blurb").textContent = f.blurb;
  $("pv-go").textContent = `See ${f.name} →`;
  $("pv-go").href = f.path;
  $("pv-themes").hidden = !f.themes;
  if (f.themes) $("pv-themes").href = f.themes;
  $("pv-source").replaceChildren(
    `Real screens, ${w} × ${h} pixels, from `,
    el("a", { href: look.from[1], target: "_blank", rel: "noopener", textContent: look.from[0] }), "."
  );
  $("pv-shots").replaceChildren(
    ...look.shots.map((s, i) => {
      const b = el("button", { type: "button", ariaLabel: s.alt }, el("img", { src: s.src, alt: "", loading: "lazy" }));
      b.style.aspectRatio = `${w} / ${h}`;
      b.addEventListener("click", () => show(i));
      return b;
    })
  );
  show(state.shot);
  const query = new URLSearchParams(picked ? { ipod: state.device, fw: state.fw } : { fw: state.fw });
  history.replaceState(null, "", `${location.pathname}?${query}`);
}

function show(i) {
  const { shots } = lookOf(state.device, state.fw);
  state.shot = ((i % shots.length) + shots.length) % shots.length;
  const s = shots[state.shot];
  const name = data.firmwares[state.fw].name;
  $("pv-img").src = s.src;
  $("pv-img").alt = `${name} on the ${data.devices[state.device].name}: ${s.alt}`;
  $("pv-caption").textContent = s.alt;
  $("pv-count").textContent = `${state.shot + 1} of ${shots.length}`;
  [...$("pv-shots").children].forEach((b, j) => b.setAttribute("aria-pressed", String(j === state.shot)));
}

document.querySelectorAll("#pv-devices [data-device]").forEach((t) =>
  t.addEventListener("click", () => {
    state.device = t.dataset.device;
    state.shot = 0;
    picked = true;
    store.set(state.device);
    note("");
    drawDevice();
  })
);

/* ---------- the click wheel: press its keys, or turn it ---------- */
const wheel = $("pv-wheel");
const STEP = 50; // degrees of turning per screen
let turn = null;
let turned = false; // a drag just ended, so ignore the click that follows it
const angle = (e) => {
  const r = wheel.getBoundingClientRect();
  return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
};
wheel.addEventListener("pointerdown", (e) => {
  turned = false;
  if (!e.target.closest(".pv-hub")) turn = { last: angle(e), sum: 0 };
});
addEventListener("pointermove", (e) => {
  if (!turn) return;
  const now = angle(e);
  turn.sum += ((now - turn.last + 540) % 360) - 180;
  turn.last = now;
  if (Math.abs(turn.sum) < STEP) return;
  show(state.shot + Math.sign(turn.sum));
  turn.sum = 0;
  turned = true;
});
["pointerup", "pointercancel"].forEach((type) => addEventListener(type, () => (turn = null)));
wheel.addEventListener("click", (e) => {
  const key = e.target.closest("[data-go]");
  if (!key || (turned && e.detail)) return;
  show(key.dataset.go === "first" ? 0 : state.shot + Number(key.dataset.go));
});

$("pv").hidden = false;
drawDevice();
// On a phone the rows scroll sideways: bring the chosen ones into view.
for (const chosen of document.querySelectorAll('#pv-devices [aria-pressed="true"], #pv-row [aria-pressed="true"]')) {
  chosen.parentElement.scrollLeft = chosen.offsetLeft - chosen.parentElement.offsetLeft - 20;
}
