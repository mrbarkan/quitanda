// What the visitor has picked to compare: up to three listing ids of one kind
// (firmware or app), kept in localStorage so the pick follows them around.
const KEY = "cwf-compare";
export const MAX = 3;

export function readPicks() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function writePicks(ids) {
  try {
    ids.length ? localStorage.setItem(KEY, JSON.stringify(ids.slice(0, MAX))) : localStorage.removeItem(KEY);
  } catch { /* private window */ }
  window.dispatchEvent(new CustomEvent("compare-change", { detail: ids }));
}

/** The small index every page carries: id → { name, kind }. */
export function readIndex() {
  try {
    return JSON.parse(document.getElementById("compare-index")?.textContent || "{}");
  } catch {
    return {};
  }
}
