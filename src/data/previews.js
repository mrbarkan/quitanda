/*
 * REAL SCREENS, PER IPOD: what /preview/ shows on each drawn iPod.
 *
 * The rule: only pictures of the firmware itself, at the size of that iPod's
 * own screen, and shared by the project. If there isn't one for an iPod, leave
 * it out. The page then says there's no picture yet, and never invents one.
 *
 * Each set is one firmware on one screen size:
 *   fw     the listing's id
 *   on     the iPods with that screen (device ids from catalog.js)
 *   from   where the pictures came from: [label, address]
 *   shots  [file, caption], best one first. The first is also the small picture
 *          in the lineup. Files live in public/previews/<fw>/.
 *
 * Screens of 220 pixels or less across are saved three times as large with hard
 * edges (each pixel becomes a 3×3 block), so they stay crisp in the browser.
 */
const rockboxShots = (size) => [
  [`${size}-menu.png`, "Main menu"],
  [`${size}-files.png`, "Browsing an album’s files"],
  [`${size}-covers.png`, "PictureFlow, its Cover Flow"],
  [`${size}-context.png`, "The menu for a song"],
  [`${size}-equalizer.png`, "Equalizer"],
];
const rockboxManual = ["the Rockbox manual", "https://www.rockbox.org/manual.shtml"];
const podboxRepo = ["the PodBox project", "https://github.com/anthonyfletcher/podbox/blob/HEAD/themes/README.md"];

export default [
  { fw: "rockbox", on: ["ipod-classic", "ipod-video"], from: rockboxManual, shots: rockboxShots(320) },
  { fw: "rockbox", on: ["ipod-photo"], from: rockboxManual, shots: rockboxShots(220) },
  { fw: "rockbox", on: ["ipod-nano-1g", "ipod-nano-2g"], from: rockboxManual, shots: rockboxShots(176) },
  { fw: "rockbox", on: ["ipod-3g", "ipod-4g"], from: rockboxManual, shots: rockboxShots(160) },
  { fw: "rockbox", on: ["ipod-mini"], from: rockboxManual, shots: rockboxShots(138) },

  {
    fw: "podbox", on: ["ipod-classic", "ipod-video"], from: podboxRepo,
    shots: [
      ["320-menu.png", "Main menu, Scrim theme"],
      ["320-playing.png", "Now Playing, Scrim theme"],
      ["320-albums.png", "Albums, with their covers"],
      ["320-covers.png", "Album Covers"],
      ["320-iclassic-menu.png", "Main menu, iClassic theme"],
      ["320-iclassic-playing.png", "Now Playing, iClassic theme"],
    ],
  },
  {
    fw: "podbox", on: ["ipod-photo"], from: podboxRepo,
    shots: [
      ["220-menu.png", "Main menu, Scrim theme"],
      ["220-playing.png", "Now Playing, Scrim theme"],
      ["220-album.png", "An album"],
      ["220-covers.png", "Album Covers"],
      ["220-iclassic-menu.png", "Main menu, iClassic theme"],
      ["220-iclassic-playing.png", "Now Playing, iClassic theme"],
    ],
  },
  {
    fw: "podbox", on: ["ipod-4g"], from: podboxRepo,
    shots: [
      ["160-menu.png", "Main menu, Scrim theme"],
      ["160-playing.png", "Now Playing, Scrim theme"],
      ["160-album.png", "An album"],
      ["160-covers.png", "Album Covers"],
      ["160-iclassic-menu.png", "Main menu, iClassic theme"],
      ["160-iclassic-playing.png", "Now Playing, iClassic theme"],
    ],
  },
  {
    fw: "podbox", on: ["ipod-mini"], from: podboxRepo,
    shots: [
      ["138-menu.png", "Main menu, Scrim theme"],
      ["138-playing.png", "Now Playing, Scrim theme"],
      ["138-albums.png", "Albums, with their covers"],
      ["138-iclassic-menu.png", "Main menu, iClassic theme"],
      ["138-iclassic-playing.png", "Now Playing, iClassic theme"],
    ],
  },

  {
    fw: "rockpod", on: ["ipod-classic", "ipod-video"], from: ["the Rockpod project", "https://github.com/nuxcodes/rockpod"],
    shots: [
      ["/screenshots/rockpod/2.png", "Main menu"],
      ["/screenshots/rockpod/3.png", "Cover Flow"],
      ["/screenshots/rockpod/4.png", "Cover Flow track list"],
      ["/screenshots/rockpod/5.png", "Main menu, Themify 2 theme"],
      ["/screenshots/rockpod/6.png", "Storage mode setting"],
    ],
  },
  {
    fw: "rockwheel", on: ["ipod-video", "ipod-classic"], from: ["the RockWheel project", "https://github.com/ssarkisy/RockWheel"],
    shots: [
      ["/screenshots/rockwheel/1.png", "Main menu"],
      ["/screenshots/rockwheel/3.png", "Now Playing"],
      ["/screenshots/rockwheel/2.png", "Cover Flow"],
      ["/screenshots/rockwheel/4.png", "Live Lyrics"],
      ["/screenshots/rockwheel/5.png", "Now Playing, Dieter theme"],
      ["/screenshots/rockwheel/6.png", "Albums, Classic dark theme"],
      ["/screenshots/rockwheel/9.png", "Control Center"],
      ["/screenshots/rockwheel/7.png", "Videos"],
      ["/screenshots/rockwheel/8.png", "Movies"],
    ],
  },
  {
    fw: "prokbox5g", on: ["ipod-video"], from: ["the ProkBox project", "https://github.com/prokbox/prokbox5g"],
    shots: [
      ["/screenshots/prokbox5g/1.png", "Main menu"],
      ["/screenshots/prokbox5g/2.png", "Now Playing"],
      ["/screenshots/prokbox5g/3.png", "Albums"],
      ["/screenshots/prokbox5g/4.png", "Videos"],
    ],
  },
  {
    fw: "rpod", on: ["ipod-classic"], from: ["the RPod project", "https://github.com/remigius-labs/rpod"],
    shots: [
      ["320-menu.png", "Main menu"],
      ["320-albums.png", "An artist’s albums"],
      ["320-playing.png", "Now Playing"],
    ],
  },
  {
    fw: "spun", on: ["ipod-classic", "ipod-video"], from: ["the Spun project", "https://github.com/majorsiebe/Stats_for_iPod"],
    shots: [
      ["320-year.png", "Your year, first card"],
      ["320-artist.png", "Your top artist"],
      ["320-albums.png", "Top albums"],
      ["320-clock.png", "Listening clock"],
      ["320-bold.png", "First card, Bold theme"],
      ["320-poster.png", "First card, Poster theme"],
    ],
  },
  {
    fw: "revisionos", on: ["ipod-classic"], from: ["the RevisionOS project", "https://github.com/aurelian-th/ipod-things"],
    shots: [
      ["320-settings.png", "Settings"],
      ["320-playing.png", "Now Playing, in Dark Mode"],
      ["320-covers.png", "Cover Flow with Ambient Art"],
      ["320-dark.png", "Appearance, in Dark Mode"],
      ["320-artists.png", "Album artists, red accent color"],
      ["320-stats.png", "Year in Review"],
    ],
  },
];

/*
 * How each iPod is drawn there, in millimeters, so they keep their true sizes
 * next to each other. Body and screen sizes are Apple's; wheel sizes and
 * positions are measured by eye. `lcd` is the screen in pixels.
 *   finishes: [name, body, wheel, center button, wheel lettering]
 */
const WHITE = ["White", "#f7f6f2", "#d5d8da", "#f7f6f2", "#ffffff"];
export const BODIES = {
  "ipod-classic": {
    w: 61.8, h: 103.5, r: 6, screen: [50.8, 38.1], top: 6.4, wheel: 39, wheelTop: 56, hub: 14, lcd: [320, 240],
    finishes: [["Silver", "#d3d7da", "#f4f4f1", "#d3d7da", "#8d9296"], ["Black", "#46484b", "#1b1c1e", "#46484b", "#e9e9e6"]],
  },
  "ipod-video": {
    w: 61.8, h: 103.5, r: 6, screen: [50.8, 38.1], top: 6.4, wheel: 39, wheelTop: 56, hub: 14, lcd: [320, 240],
    finishes: [["Black", "#17181a", "#33363a", "#17181a", "#e9e9e6"], WHITE],
  },
  "ipod-photo": { w: 61, h: 104.1, r: 7, screen: [39.7, 31.7], top: 9, wheel: 43, wheelTop: 52, hub: 16, lcd: [220, 176], finishes: [WHITE] },
  "ipod-4g": { w: 61, h: 104.1, r: 7, screen: [39.7, 31.7], top: 9, wheel: 43, wheelTop: 52, hub: 16, lcd: [160, 128], finishes: [WHITE] },
  "ipod-3g": { w: 61, h: 104.1, r: 7, screen: [39.7, 31.7], top: 7, wheel: 40, wheelTop: 57, hub: 15, lcd: [160, 128], keys: { top: 44.4, d: 7.6 }, finishes: [["White", "#f7f6f2", "#f0efea", "#f7f6f2", "#8d9296"]] },
  "ipod-mini": {
    w: 50.8, h: 91.4, r: 5, screen: [33.2, 26.4], top: 9, wheel: 35, wheelTop: 47, hub: 13, lcd: [138, 110],
    finishes: [["Green", "#b9dda9", "#eceeea", "#b9dda9", "#7e9a72"], ["Blue", "#a9cbe6", "#eceeea", "#a9cbe6", "#6f8fa8"], ["Pink", "#f0bccb", "#eceeea", "#f0bccb", "#b07f8e"], ["Silver", "#d3d7da", "#eceeea", "#d3d7da", "#8d9296"], ["Gold", "#e2d3a4", "#eceeea", "#e2d3a4", "#a1935f"]],
  },
  "ipod-nano-1g": {
    w: 40.6, h: 88.9, r: 4, screen: [30.5, 22.9], top: 7, wheel: 30, wheelTop: 50, hub: 11, lcd: [176, 132],
    finishes: [["Black", "#17181a", "#33363a", "#17181a", "#e9e9e6"], WHITE],
  },
  "ipod-nano-2g": {
    w: 40.6, h: 88.9, r: 4, screen: [30.5, 22.9], top: 7, wheel: 30, wheelTop: 50, hub: 11, lcd: [176, 132],
    finishes: [["Blue", "#7fb2e0", "#f4f4f1", "#7fb2e0", "#8d9296"], ["Silver", "#d3d7da", "#f4f4f1", "#d3d7da", "#8d9296"], ["Green", "#b5d765", "#f4f4f1", "#b5d765", "#8d9296"], ["Pink", "#ee86b0", "#f4f4f1", "#ee86b0", "#8d9296"], ["Black", "#2a2c2f", "#17181a", "#2a2c2f", "#e9e9e6"]],
  },
};
