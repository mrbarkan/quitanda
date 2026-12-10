// The compare page. The address (?ids=a,b,c) says what to show, so a
// comparison can be shared; without one, it shows what the visitor picked.
import { MAX, readPicks, writePicks } from "../lib/compare-store.js";

const $ = (id) => document.getElementById(id);
const grid = $("cmp");
const cols = Object.fromEntries([...grid.querySelectorAll("[data-col]")].map((c) => [c.dataset.col, c]));
const addCol = $("cmp-add");
const pick = $("cmp-pick");
const diff = $("cmp-diff");
const names = JSON.parse($("cmp-device-names").textContent);
let mine = null;
try { mine = localStorage.getItem("cwf-device"); } catch { /* private window */ }

const clean = (ids) => {
  const out = [];
  for (const id of ids) {
    if (!cols[id] || out.includes(id)) continue;
    if (out.length && cols[out[0]].dataset.kind !== cols[id].dataset.kind) continue;
    out.push(id);
  }
  return out.slice(0, MAX);
};

const asked = new URLSearchParams(location.search).get("ids");
let ids = clean(asked != null ? asked.split(",") : readPicks());
if (asked != null) writePicks(ids);

function render() {
  const kind = ids.length ? cols[ids[0]].dataset.kind : null;
  Object.values(cols).forEach((c) => (c.hidden = true));
  grid.querySelectorAll("[data-labels]").forEach((l) => (l.hidden = !kind || l.dataset.labels !== kind));
  grid.classList.toggle("is-empty", !kind);
  document.querySelector(".cmp-bar").hidden = !kind;
  ids.forEach((id, i) => {
    cols[id].hidden = false;
    cols[id].style.gridColumn = String(i + 2);
  });

  const room = ids.length < MAX;
  addCol.hidden = !room;
  addCol.style.gridColumn = kind ? String(ids.length + 2) : "1";
  grid.style.setProperty("--cols", String(ids.length + (room ? 1 : 0)));
  pick.value = "";
  pick.querySelectorAll("optgroup").forEach((g) => (g.hidden = g.disabled = !!kind && g.dataset.kind !== kind));
  pick.querySelectorAll("option[value]").forEach((o) => (o.disabled = ids.includes(o.value)));

  $("cmp-empty").hidden = ids.length > 0;
  $("cmp-diff-wrap").classList.toggle("is-off", ids.length < 2);
  diff.disabled = ids.length < 2;
  markRows();
  markMine();

  // Commas stay readable in the address, so a shared link says what it compares.
  history.replaceState(null, "", location.pathname + (ids.length ? `?ids=${ids.join(",")}` : "") + location.hash);
}

// A row differs when its value isn't the same in every shown column. The
// best value in a scored row gets a small tag, if there is a single best.
function markRows() {
  const shown = ids.map((id) => cols[id]);
  const rows = new Set([...grid.querySelectorAll("[data-v]")].map((c) => c.dataset.row));
  for (const row of rows) {
    const cells = shown.map((c) => c.querySelector(`[data-row="${row}"]`)).filter(Boolean);
    const differs = cells.length > 1 && new Set(cells.map((c) => c.dataset.v)).size > 1;
    grid.querySelectorAll(`[data-labels] [data-row="${row}"], [data-col] [data-row="${row}"]`).forEach((c) => {
      c.classList.toggle("is-diff", differs);
      c.classList.toggle("is-same", !differs && cells.length > 1);
    });

    grid.querySelectorAll(`[data-row="${row}"] .cmp-win`).forEach((t) => t.remove());
    const scored = cells.filter((c) => c.dataset.score);
    if (scored.length < 2 || !differs) continue;
    const val = (c) => (row === "updated" ? c.dataset.score : Number(c.dataset.score));
    const best = scored.reduce((a, b) => (val(b) > val(a) ? b : a));
    if (scored.filter((c) => val(c) === val(best)).length > 1) continue;
    const tag = document.createElement("span");
    tag.className = "cmp-win";
    tag.textContent = best.dataset.win;
    (best.querySelector(".cmp-count") || best).append(tag);
  }
  grid.classList.toggle("only-diff", diff.checked && ids.length > 1);
}

// The visitor's own iPod, if they picked one on the home page.
function markMine() {
  grid.querySelectorAll("[data-device]").forEach((li) => li.classList.toggle("is-mine", li.dataset.device === mine));
  ids.forEach((id) => {
    const line = cols[id].querySelector("[data-mine]");
    const li = mine && cols[id].querySelector(`[data-device="${CSS.escape(mine)}"]`);
    if (!line || !li) return;
    const fit = li.classList.contains("fit-full") ? "full" : li.classList.contains("fit-partial") ? "partial" : "none";
    const verb = cols[id].dataset.kind === "app" ? "Syncs" : "Runs on";
    line.hidden = false;
    line.className = `cmp-mine fit-${fit}`;
    line.textContent = fit === "full" ? `${verb} your ${names[mine]}` : fit === "partial" ? `Partly works on your ${names[mine]}` : `Not for your ${names[mine]}`;
  });
}

function set(next) {
  ids = clean(next);
  writePicks(ids);
  render();
}

pick.addEventListener("change", () => pick.value && set([...ids, pick.value]));
diff.addEventListener("change", markRows);
grid.addEventListener("click", (e) => {
  const x = e.target.closest("[data-drop]");
  if (x) set(ids.filter((id) => id !== x.dataset.drop));
});
render();
