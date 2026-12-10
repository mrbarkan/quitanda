// What the visitor has picked to compare: up to three listing ids of one kind
// (firmware or app), kept in localStorage so the pick follows them around.
const KEY = "cwf-compare";
export const MAX = 3;

// A copy in memory, for browsers that block storage: picking still works
// there, and the pick is only lost when they leave the page.
let memory = [];
let stored = true;

export function readPicks() {
  if (stored) {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, MAX) : [];
    } catch {
      stored = false;
    }
  }
  return memory;
}

export function writePicks(ids) {
  memory = ids.slice(0, MAX);
  try {
    memory.length ? localStorage.setItem(KEY, JSON.stringify(memory)) : localStorage.removeItem(KEY);
  } catch {
    stored = false;
  }
  window.dispatchEvent(new CustomEvent("compare-change", { detail: memory }));
}

/** The small index every page carries: id → { name, kind }. */
export function readIndex() {
  try {
    return JSON.parse(document.getElementById("compare-index")?.textContent || "{}");
  } catch {
    return {};
  }
}
