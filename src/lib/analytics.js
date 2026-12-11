// Visit counting with GoatCounter (goatcounter.com): which pages get read
// and which downloads get clicked, as totals. It sets no cookies and stores
// nothing in the visitor's browser. The value here is public: it appears in
// the page source.
//
// While GOATCOUNTER_CODE is empty, the site loads no counter at all and the
// click labels below add nothing to the pages. If you change what is
// counted, change /privacy/ in the same commit.
import { EMULATORS } from "./emulator.js";

/** The account's code: "mrbarkan" for mrbarkan.goatcounter.com. Empty turns counting off. */
export const GOATCOUNTER_CODE = "mrbarkan";

/** Only the published site counts: never local development or the emulators. */
export const countingOn = Boolean(GOATCOUNTER_CODE) && import.meta.env.PROD && !EMULATORS;
export const COUNT_URL = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;

/**
 * Runs once GoatCounter's script has loaded. It counts the page view and
 * binds the click labels, as the script would by itself, with two things
 * left out of what is sent: anything after the "?" in the address (search
 * words, theme IDs, the key in an unsubscribe link), and the previous page
 * when that page was on this site.
 */
export const COUNT_ONLOAD = `(function (g) {
  var get = g.get_data;
  g.get_data = function (vars) {
    var data = get(vars);
    data.q = "";
    data.p = String(data.p).split("?")[0];
    if (data.r && data.r.indexOf(location.origin + "/") === 0) data.r = "";
    return data;
  };
  function go() {
    if (!("visibilityState" in document) || document.visibilityState === "visible") g.count();
    else document.addEventListener("visibilitychange", function once() {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", once);
      g.count();
    });
    g.bind_events();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})(window.goatcounter);`.replace(/\s*\n\s*/g, " ");

const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The names clicks are counted under. They show up in GoatCounter as paths. */
export const CLICK = {
  get: (id, device) => (device ? `get/${id}/${device}` : `get/${id}`),
  link: (id, label) => `link/${id}/${slug(label)}`,
  compare: (id) => `compare-link/${id}`,
  theme: (id) => `theme/${id}`,
};

/**
 * Attributes that count a click on a link or button: spread them onto the
 * element. `title` is the readable name GoatCounter lists it under. Returns
 * nothing while counting is off.
 */
export function countClick(name, title) {
  return countingOn ? { "data-goatcounter-click": name, "data-goatcounter-title": title } : {};
}

/** After adding counted elements to a page that has already loaded, bind them. */
export function bindCountedClicks() {
  if (countingOn) window.goatcounter?.bind_events?.();
}
