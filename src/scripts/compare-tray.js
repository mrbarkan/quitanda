// Wires every "Compare" button on the page to the picks, and keeps the bar at
// the bottom of the screen in step with them.
import { MAX, readPicks, writePicks, readIndex } from "../lib/compare-store.js";

const index = readIndex();
const tray = document.getElementById("cmp-tray");
const note = document.getElementById("cmp-tray-note");
const T = JSON.parse(document.getElementById("compare-words")?.textContent || "{}");
let noteTimer = 0;

function say(text) {
  if (!note) return;
  note.textContent = text;
  note.hidden = !text;
  clearTimeout(noteTimer);
  if (text) noteTimer = setTimeout(() => say(""), 4000);
}

function picks() {
  return readPicks().filter((id) => index[id]);
}

function toggle(id) {
  const now = picks();
  if (now.includes(id)) return writePicks(now.filter((x) => x !== id));
  if (now.length && index[now[0]].kind !== index[id].kind) {
    say(T.trayMixed || "");
    return writePicks([id]);
  }
  if (now.length >= MAX) return say(T.trayFull || "");
  writePicks([...now, id]);
}

function render() {
  const now = picks();
  document.querySelectorAll("[data-compare]").forEach((b) => b.setAttribute("aria-pressed", String(now.includes(b.dataset.compare))));
  if (!tray) return;
  tray.hidden = !now.length;
  document.body.classList.toggle("has-tray", now.length > 0);
  document.getElementById("cmp-tray-n").textContent = String(now.length);
  const list = document.getElementById("cmp-tray-list");
  list.replaceChildren(
    ...now.map((id) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cmp-tray-chip";
      b.dataset.remove = id;
      b.setAttribute("aria-label", `Take ${index[id].name} out`);
      b.innerHTML = `<span></span><b aria-hidden="true">×</b>`;
      b.firstChild.textContent = index[id].name;
      li.append(b);
      return li;
    }),
  );
  const go = document.getElementById("cmp-tray-go");
  const base = go.getAttribute("href").split("?")[0];
  go.href = `${base}?ids=${now.join(",")}`;
  go.classList.toggle("is-waiting", now.length < 2);
  go.title = now.length < 2 ? tray.dataset.one : "";
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-compare]");
  if (add && index[add.dataset.compare]) {
    e.preventDefault();
    toggle(add.dataset.compare);
    return;
  }
  const off = e.target.closest("[data-remove]");
  if (off) writePicks(picks().filter((x) => x !== off.dataset.remove));
});
window.addEventListener("compare-change", render);
window.addEventListener("storage", (e) => e.key === "cwf-compare" && render());
render();
