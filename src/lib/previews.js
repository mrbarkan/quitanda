// Which firmwares have real screens to show, and on which iPods.
import sets, { BODIES } from "../data/previews.js";
import { firmwares, devices, byShelf, runsOn, href, STATUS, byId, plain, themeTargets } from "./catalog.js";

const fileOf = (fw, file) => href(file.startsWith("/") ? file : `/previews/${fw}/${file}`);

/** { "ipod-classic": { podbox: { shots: [{ src, alt }], from } } } */
const byDevice = {};
for (const s of sets) {
  if (!byId[s.fw]) continue; // the listing was taken down
  for (const d of s.on) {
    if (!runsOn(d).some((f) => f.id === s.fw)) throw new Error(`previews.js shows ${s.fw} on ${d}, but catalog.js doesn't list it there.`);
    (byDevice[d] ||= {})[s.fw] = { from: s.from, shots: s.shots.map(([file, alt]) => ({ src: fileOf(s.fw, file), alt })) };
  }
}

/** The iPods the preview page can draw: the ones with at least one real screen. */
export const previewDevices = devices.filter((d) => byDevice[d.id] && BODIES[d.id]);

/** True when a listing has a real screen on some iPod. */
export const hasPreview = (id) => previewDevices.some((d) => byDevice[d.id][id]);

export const previewCount = (deviceId) => Object.keys(byDevice[deviceId] || {}).length;

/** Everything the page script needs. */
export const previewData = {
  devices: Object.fromEntries(
    previewDevices.map((d) => {
      const all = runsOn(d.id).sort(byShelf);
      return [d.id, {
        name: d.name,
        short: d.short,
        body: BODIES[d.id],
        looks: all.filter((f) => byDevice[d.id][f.id]).map((f) => ({ id: f.id, ...byDevice[d.id][f.id] })),
        missing: all.filter((f) => !byDevice[d.id][f.id]).map((f) => f.id),
        partial: all.filter((f) => (f.partial || []).includes(d.id)).map((f) => f.id),
      }];
    })
  ),
  firmwares: Object.fromEntries(
    firmwares.map((f) => [f.id, {
      name: f.name,
      maker: f.maker,
      path: href(f.path),
      blurb: plain(f.blurb),
      status: f.status,
      ripeness: `${STATUS[f.status].ripeness} · ${STATUS[f.status].plain}`,
      themes: themeTargets.some((t) => t.id === f.id) ? href(`/themes/?for=${f.id}`) : null,
    }])
  ),
};
