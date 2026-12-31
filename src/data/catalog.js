/*
 * The Quitanda catalog: the single source of truth for the site.
 * Firmware, library apps, hardware mods and the watch list all live here.
 *
 * ADDING A FIRMWARE
 *   Copy an object in `firmwares`, give it a unique `id` (lowercase letters,
 *   digits and hyphens; it becomes the page address, e.g. /firmware/rockpod/)
 *   and fill it in. Then add a line to `latest` so visitors see what changed.
 *
 * FIELDS
 *   maker        person or group who makes it
 *   categories   ids from `categories` below
 *   pinned       puts it at the front of the shelf. A number sets the order
 *                (1 comes first); `true` comes after the numbered ones
 *   status       "stable" | "beta" | "experimental" | "archived"
 *                Go by the best release people can get. If there is a stable
 *                release, it is "stable", even when a beta channel runs next
 *                to it. "beta" is for projects whose only builds so far are
 *                betas or pre-releases.
 *   version      latest version label, or null
 *   updated      ISO date (YYYY-MM-DD or YYYY-MM) of the latest release, or null
 *   github       "owner/repo" if the code is on GitHub. The nightly job then
 *                keeps stars, version and date fresh (src/data/github-stats.json
 *                overrides the values written here).
 *   stars        GitHub stars, used until the nightly job has run
 *   blurb        one or two sentences, shown on the card
 *   more         extra paragraphs, shown under MORE
 *   features     short list shown under MORE
 *   devices      device ids it fully supports; `partial` for ones with gaps
 *   requires     what must be in place first (optional)
 *   install      ordered steps. Wrap file names and paths in `backticks`.
 *   wayBack      how to get back to what was there before, when it isn't
 *                "copy the .rockbox folder back" (optional)
 *   basedOn      id of the listing it forks, e.g. "rockbox"
 *   family       what it's built on, for the "Built on" filter: "rockbox" |
 *                "stock" (patches Apple's firmware) | "scratch" (something
 *                new). Leave it out when `basedOn` leads back to Rockbox.
 *   suggestedBy  who told us about it: "u/RedditName", or a list of them.
 *                Works on firmwares, apps and mods; the contributors page
 *                reads it.
 *   rockboxThemes  false for a Rockbox fork with its own interface that
 *                can't load Rockbox themes; it is then left off the themes pages
 *   files        file names per device: { label, file, device }. `device` is
 *                a device id; with it, the listing offers that file to
 *                people who picked that iPod.
 *   menu         four short words shown on a drawn iPod screen when the
 *                listing has no screenshot
 *   links        the first is the main button; the rest go in its menu.
 *                icon: "download" | "install" | "source" | "docs" | "release" | "info"
 *
 * THE HOUSE SPECIAL
 *   `special` puts one listing in the spotlight on the home page, under the
 *   iPod picker. Change `id` and the words to feature something else, or
 *   delete the block to show nothing.
 *     id        the listing to feature (firmware or app)
 *     since     the day it went up (YYYY-MM-DD); shown as "Picked on"
 *     until     optional last day. After it the section hides itself, so an
 *               old pick never lingers
 *     headline  what's new, in a few words
 *     text      one or two sentences
 *     points    up to four short lines
 *     shots     optional: which of the listing's screenshots to show (their
 *               `src` in screenshots.json). Without it, the first two
 *     source    optional link to the maker's own notes: { label, url }
 *
 * The starter entries were compiled from each project's public pages in
 * November 2026. Check versions and dates before you launch.
 */
export default {
  updatedOn: "2026-12-31",

  special: {
    id: "rockwheel",
    since: "2026-12-31",
    until: "2027-01-31",
    headline: "The iPod you remember, kept up to date",
    text: "RockWheel looks and feels like Apple’s own iPod software, and still syncs with Finder or iTunes. Underneath it’s modern, and it keeps getting better: 3.0 came out on 17 December and 3.1 on 26 December.",
    points: [
      "Apple-style menus, Cover Flow and click wheel feel",
      "FLAC, lyrics that follow the song and dark themes",
      "Smart Mixes, a Control Center and your year in music",
      "One app installs it and brings each update"
    ],
    shots: ["screenshots/rockwheel/1.png", "screenshots/rockwheel/9.png"],
    source: { label: "The release, at the source", url: "https://github.com/ssarkisy/RockWheel/releases/tag/v3.1.0" }
  },

  latest: {
    date: "2026-12-31",
    lines: [
      { label: "Watching", ids: ["skiffle"], suffix: "on the watch list, with no download yet" },
      { label: "Added firmware", ids: ["denpod", "rainbos-4g"] },
      { label: "Updated firmware", ids: ["rockwheel", "podbox", "revisionos", "repriseos", "pixo-plus", "spielbox", "rpod"] },
      { label: "Added firmware", ids: ["spielbox", "pixo-plus", "spun", "revisionos"] },
      { label: "Added firmware", ids: ["repriseos", "classic-6g-newer-firmware"] },
      { label: "Added library apps", ids: ["clickwheel-games", "handbrake-ipod"] },
      { label: "Added mods", ids: ["bluetooth-adapters"], suffix: "and more storage options" },
      { label: "Added firmware", ids: ["rockwheel", "prokbox5g"] },
      { label: "Added library apps", ids: ["iopenpod", "stonepod", "swinsian", "foo-dop", "copytrans-manager", "musicbee", "rhythmbox", "finder-itunes", "cratedigger"] },
      { label: "Added firmware", ids: ["podbox", "rodbox", "rockbox", "rockpod", "rockpod-apple2026", "rpod", "ipod-sun", "ipodlinux"] }
    ]
  },

  platforms: ["macOS", "Windows", "Linux", "iPhone", "Web"],

  categories: [
    { id: "players",    name: "Music players" },
    { id: "interfaces", name: "Interfaces & themes" },
    { id: "audio",      name: "Audio & hardware" },
    { id: "tools",      name: "Tools & exploits" },
    { id: "games",      name: "Games & extras" }
  ],

  // `model` is the number printed on the back of the iPod. `look` picks the
  // little drawing used in the "Which iPod is yours?" picker.
  devices: [
    { id: "ipod-1g2g",    name: "iPod 1st / 2nd gen",   short: "1G/2G",   years: "2001–02", model: "M8541 (1st gen), A1019 (2nd gen)", look: "full" },
    { id: "ipod-3g",      name: "iPod 3rd gen",         short: "3G",      years: "2003", model: "A1040", look: "third" },
    { id: "ipod-4g",      name: "iPod 4th gen",         short: "4G",      years: "2004", model: "A1059", look: "full" },
    { id: "ipod-photo",   name: "iPod Photo / Color",   short: "Photo",   years: "2004–05", model: "A1099", look: "full" },
    { id: "ipod-video",   name: "iPod Video 5G / 5.5G", short: "Video",   years: "2005–07", model: "A1136", look: "video" },
    { id: "ipod-classic", name: "iPod Classic 6G / 7G", short: "Classic", years: "2007–14", model: "A1238", look: "classic" },
    { id: "ipod-mini",    name: "iPod mini 1G / 2G",    short: "mini",    years: "2004–05", model: "A1051", look: "mini" },
    { id: "ipod-nano-1g", name: "iPod nano 1st gen",    short: "nano 1G", years: "2005", model: "A1137", look: "nano" },
    { id: "ipod-nano-2g", name: "iPod nano 2nd gen",    short: "nano 2G", years: "2006", model: "A1199", look: "nano2" },
    { id: "ipod-nano-3g", name: "iPod nano 3rd gen",    short: "nano 3G", years: "2007", model: "A1236", look: "squat" },
    { id: "ipod-nano-4g", name: "iPod nano 4th gen",    short: "nano 4G", years: "2008", model: "A1285", look: "tall" },
    { id: "ipod-nano-5g", name: "iPod nano 5th gen",    short: "nano 5G", years: "2009", model: "A1320", look: "nano5" },
    { id: "ipod-nano-6g", name: "iPod nano 6th gen",    short: "nano 6G", years: "2010", model: "A1366", look: "clip" },
    { id: "ipod-nano-7g", name: "iPod nano 7th gen",    short: "nano 7G", years: "2012–15", model: "A1446", look: "touch" }
  ],

  firmwares: [
    {
      id: "rockbox",
      menu: ["Files", "Database", "Now Playing", "Plugins"],
      name: "Rockbox",
      maker: "The Rockbox Project",
      categories: ["players", "games"],
      pinned: true,
      status: "stable",
      version: "4.0",
      updated: "2025-04",
      github: null,
      stars: null,
      license: "GPL-2.0",
      blurb: "The open source firmware most of the others build on. It replaces Apple’s software with one that plays FLAC, Opus and more, gaplessly, with themes, an equalizer and plugins.",
      more: [
        "Rockbox installs alongside Apple’s firmware, so you can still boot the original by holding a button at power-on. Rockbox Utility detects your iPod and installs the bootloader and the `.rockbox` folder in one step.",
        "Most firmwares on this page are forks of Rockbox and need its bootloader in place first."
      ],
      features: [
        "Plays FLAC, Opus, Vorbis, ALAC, WavPack and more",
        "Gapless playback, replay gain and crossfeed",
        "Ten-band parametric equalizer",
        "Hundreds of community themes",
        "Plugins: games, visualizers, a file browser",
        "Dual boot with Apple’s firmware"
      ],
      devices: ["ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-classic", "ipod-mini", "ipod-nano-1g", "ipod-nano-2g"],
      partial: [],
      requires: "A computer running Windows, macOS or Linux",
      install: [
        "Back up your music. If the iPod has never been restored, restore it with iTunes or Finder first.",
        "Download and open Rockbox Utility.",
        "Connect the iPod. Rockbox Utility detects the model.",
        "Choose Minimal or Complete installation. This installs the bootloader and the `.rockbox` folder.",
        "Eject the iPod and reboot. It now starts in Rockbox."
      ],
      files: [
        { label: "Every supported iPod", file: "Rockbox Utility" }
      ],
      links: [
        { label: "Install", url: "https://www.rockbox.org/wiki/RockboxUtility", icon: "install" },
        { label: "All downloads", url: "https://www.rockbox.org/download/", icon: "download" },
        { label: "Manual", url: "https://www.rockbox.org/manual.shtml", icon: "docs" },
        { label: "Source", url: "https://git.rockbox.org/", icon: "source" }
      ]
    },

    {
      id: "rockpod",
      name: "Rockpod",
      maker: "nuxcodes",
      categories: ["players", "audio", "interfaces"],
      status: "stable",
      version: "5.5",
      updated: "2026-08-01",
      github: "nuxcodes/rockpod",
      stars: null,
      license: "GPL-2.0",
      basedOn: "rockbox",
      blurb: "A Rockbox fork for the Classic and Video that sends digital audio out of the dock connector, with a rewritten Cover Flow and colors taken from your album art.",
      more: [
        "Rockpod drops in over official Rockbox: you unzip it over what’s there, and nothing is erased. Version 5.5 fixes problems with Bluetooth transmitters and car stereos, phantom clicks when a button is held, and 48 kHz files playing at the wrong speed. USB audio is now for the Classic only.",
        "Digital audio out works with “Made for iPod” accessories such as DACs, speakers and docks. A 6.0 alpha brings it to the iPod Video, but it hasn’t been tried on a real one yet."
      ],
      features: [
        "Digital audio out of the dock port, for “Made for iPod” accessories (Classic)",
        "Cover Flow with seven visible slides and its own menu entry",
        "Interface colors taken from the playing album, with smooth fades",
        "Storage tuned for iFlash and SSD mods",
        "Powers down the audio chip when idle, and knows when it’s charging",
        "Strips “01 ” prefixes from track names"
      ],
      devices: ["ipod-classic", "ipod-video"],
      partial: [],
      requires: "Rockbox bootloader already installed",
      install: [
        "Check that your iPod already runs the Rockbox bootloader. If not, install Rockbox first.",
        "Download the zip for your model.",
        "Connect the iPod in disk mode.",
        "Extract the zip to the root of the iPod. It creates or updates the `.rockbox` folder and leaves your music alone.",
        "Eject and reboot. Cover Flow rebuilds its album art cache on first launch."
      ],
      files: [
        { label: "iPod Classic 6G / 7G", file: "rockbox-ipod6g.zip", device: "ipod-classic" },
        { label: "iPod Video 5G / 5.5G", file: "rockbox-ipodvideo-5g.zip", device: "ipod-video" }
      ],
      links: [
        { label: "Download", url: "https://github.com/nuxcodes/rockpod/releases/latest", icon: "download" },
        { label: "All releases", url: "https://github.com/nuxcodes/rockpod/releases", icon: "release" },
        { label: "Source", url: "https://github.com/nuxcodes/rockpod", icon: "source" }
      ]
    },

    {
      id: "rockpod-apple2026",
      name: "Apple2026 UI",
      maker: "Ricolinos",
      categories: ["interfaces"],
      status: "experimental",
      version: "Beta Update 2",
      updated: null,
      github: "Ricolinos/ipod-custom-os",
      stars: null,
      license: "GPL-2.0, fonts excluded",
      basedOn: "rockpod",
      blurb: "A Rockpod branch that lays a modern Apple-style interface over the Classic, with a split main menu and an interface in Spanish.",
      more: [
        "It keeps Rockpod’s digital audio out, Cover Flow and power saving for flash storage. Colors that follow the album art are off by default. Its maker calls it an experimental beta: expect bugs, and things that used to work breaking, and keep a copy of your old `.rockbox` folder.",
        "The bitmap fonts are derived from Apple’s SF Pro and SF Compact for educational use and are not covered by the GPL."
      ],
      features: [
        "The Apple2026 look",
        "Split main menu",
        "Interface in Spanish",
        "Rockpod’s digital audio out and Cover Flow"
      ],
      devices: ["ipod-classic"],
      partial: ["ipod-video"],
      requires: "Rockbox bootloader already installed",
      install: [
        "Check that your iPod already runs the Rockbox bootloader.",
        "Download the zip for your model.",
        "Connect the iPod in disk mode and copy the existing `.rockbox` folder to your computer.",
        "Extract the zip to the root of the iPod, replacing `.rockbox`.",
        "Eject and reboot. With a battery upgrade or iFlash mod, check Settings › System › Battery and Disk."
      ],
      files: [
        { label: "iPod Classic 6G / 7G", file: "rockbox-ipod6g.zip", device: "ipod-classic" },
        { label: "iPod Video 5G / 5.5G (alpha)", file: "rockbox-ipodvideo-5g.zip", device: "ipod-video" }
      ],
      links: [
        { label: "Download", url: "https://github.com/Ricolinos/ipod-custom-os", icon: "download" },
        { label: "Source", url: "https://github.com/Ricolinos/ipod-custom-os", icon: "source" }
      ]
    },

    {
      id: "spun",
      menu: ["Spun", "Top Artists", "Achievements", "Settings"],
      name: "Spun",
      maker: "Siebe Majoor (majorsiebe)",
      categories: ["players", "games"],
      status: "stable",
      version: "v2.0",
      updated: "2026-12-02",
      github: "majorsiebe/Stats_for_iPod",
      stars: null,
      license: "GPL-2.0",
      basedOn: "rockbox",
      blurb: "Spotify Wrapped that lives on your iPod: a Rockbox plugin that reads your listening log and turns it into cards with your top artists, songs and albums, listening time, a year heatmap and 345 achievements.",
      more: [
        "Spun reads Rockbox’s own `playback.log` and shows it on the iPod, so you don’t need a computer to see your stats. It turns logging on for you on a fresh install. It comes as a whole modified copy of Rockbox, not a plugin file you add, so it replaces the Rockbox on your iPod. Updating to official Rockbox removes it until you reinstall.",
        "Each release has a “Conservative” and a “Full” build. Conservative keeps Rockbox’s normal memory limit for plugins and handles about 20,000 played tracks on a Classic or 4,500 on a Video. Full raises the limit to around 60,000, but leaves less memory for playing music and can break other plugins. Its maker advises against Full on a 30 GB iPod Video, and says the Full build for the Classic hasn’t been tested. On the Video, the new Bold and Poster themes come only with the Full build.",
        "Its maker says it works best on flash-modded iPods, since it can keep waking a hard drive, and that the code was written with Claude. Set the iPod’s clock first and shut down properly by holding Play/Pause, or the last plays can be lost."
      ],
      features: [
        "Top artists, songs and albums, with album art",
        "Listening clock, skip report and a year heatmap",
        "Week-by-week year overview and Year vs Year",
        "16 listening types and 345 achievements",
        "Classic, Bold and Poster themes",
        "Saves cards as images, and a Favourites playlist of your top 100"
      ],
      devices: ["ipod-classic", "ipod-video"],
      partial: [],
      requires: "Rockbox already on the iPod, with its clock set",
      install: [
        "Read the project’s “Choosing a Build” section and pick Conservative or Full.",
        "Back up your `.rockbox` folder. The zip replaces the Rockbox binary, including any other custom build.",
        "Download the zip for your iPod from the latest release.",
        "Extract it to the root of the iPod and replace existing files when asked.",
        "Eject and reboot. Spun is in the main menu, and logging is turned on automatically."
      ],
      wayBack: "Copy your backed-up `.rockbox` folder back, or reinstall Rockbox the usual way. An official Rockbox update also removes Spun.",
      files: [
        { label: "iPod Classic 6G / 7G", file: "spun-v2.0-ipod6g.zip", device: "ipod-classic" },
        { label: "iPod Video 5G / 5.5G", file: "spun-v2.0-ipodvideo.zip", device: "ipod-video" },
        { label: "Full build, iPod Classic (untested)", file: "spun-v2.0-ipod6g-full.zip" },
        { label: "Full build, iPod Video", file: "spun-v2.0-ipodvideo-full.zip" }
      ],
      links: [
        { label: "Download", url: "https://github.com/majorsiebe/Stats_for_iPod/releases/latest", icon: "download" },
        { label: "Choosing a build", url: "https://github.com/majorsiebe/Stats_for_iPod#choosing-a-build", icon: "docs" },
        { label: "Achievements list", url: "https://github.com/majorsiebe/Stats_for_iPod/blob/main/ACHIEVEMENTS.md", icon: "docs" },
        { label: "All releases", url: "https://github.com/majorsiebe/Stats_for_iPod/releases", icon: "release" },
        { label: "Source", url: "https://github.com/majorsiebe/Stats_for_iPod", icon: "source" }
      ]
    },

    {
      id: "rpod",
      name: "RPod",
      maker: "remigius-labs",
      categories: ["interfaces"],
      status: "beta",
      version: "0.1.0",
      updated: "2026-10-28",
      github: "remigius-labs/rpod",
      stars: 0,
      license: "GPL-2.0",
      basedOn: "rockbox",
      blurb: "A modernized Rockbox for the iPod Classic with album covers while you browse, simpler menus and a gold theme of its own.",
      more: [
        "RPod shows each album with its cover when you open an artist, trims the main menus to six items each, and shows volume from 0 to 100. Its one theme, Hermit, sets gold icons over a painted landscape. Each change is kept separate, on top of one fixed version of official Rockbox, so it’s easy to see exactly what differs.",
        "It was built and tested on a 7th gen Classic, and its maker says the download hasn’t been tried as a fresh install by anyone else, so back up first. Album covers need small pictures that a script makes on a Mac or Linux computer."
      ],
      features: [
        "Album covers while browsing",
        "Sleep timer, with an end-of-track option",
        "Volume from 0 to 100 in even steps",
        "Bookmarks shown as cards, with cover and time",
        "The Hermit theme"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "Rockbox bootloader already installed",
      install: [
        "If the iPod has never run Rockbox, install the Rockbox bootloader with Rockbox Utility first.",
        "Back up your music and your `.rockbox` folder. The zip replaces its settings too.",
        "Download the zip from the project’s releases.",
        "Unzip it to the root of the iPod so `.rockbox` sits at the top, then eject properly before unplugging."
      ],
      files: [],
      links: [
        { label: "Download", url: "https://github.com/remigius-labs/rpod/releases", icon: "download" },
        { label: "What changed", url: "https://github.com/remigius-labs/rpod/blob/HEAD/CHANGELOG.md", icon: "release" },
        { label: "Project page", url: "https://github.com/remigius-labs/rpod", icon: "docs" },
        { label: "Source", url: "https://github.com/remigius-labs/rockbox", icon: "source" }
      ]
    },

    {
      id: "podbox",
      name: "PodBox",
      maker: "anthonyfletcher",
      categories: ["players", "interfaces", "audio", "games"],
      pinned: 1,
      status: "stable",
      version: null,
      updated: null,
      github: "anthonyfletcher/podbox",
      stars: 67,
      license: "GPL-2.0",
      basedOn: "rockpod",
      blurb: "Rockbox reworked for the Classic and Video, and now the iPod 4G, Photo and first mini, with album covers and artist photos beside every list and a Now Playing screen colored by the track.",
      more: [
        "PodBox builds on Rockbox and Rockpod and adds a lot: audiobook and podcast tracking, a Playback Report with listening stats, a Playlist Engine that builds playlists from how your music sounds, an Arcade of click-wheel games, and car, dock and USB DAC support. The December 2026 updates added a Videos shelf (H.264 and MPEG-4, on the Classic and Video) and a radio that plays your own library as stations. Several features are marked new or experimental.",
        "Since December 2026 it also runs on the iPod 4G with the greyscale screen, redrawn for 160 \u00d7 128 pixels in four greys. Two themes made for that screen come in its zip, Scrim 160 and iClassic 160; themes made for the color iPods don\u2019t fit. Covers are drawn in grey with a choice of dithering. The 4G\u2019s screen is slow to change, so moving things smear, which shows most in games. The iPod Photo and the first-generation mini have joined since, each with Scrim and iClassic themes drawn for its screen. The second-generation mini isn\u2019t supported.",
        "It has no Rockbox plugins: the viewers are built in and the games are its own. Artist pictures come from a `folder.jpg` in each artist\u2019s folder. CrateDigger can write these for you. The bundled themes are updated with each release."
      ],
      features: [
        "Art beside every list, plus an Artist Portraits carousel",
        "Colors from the playing track, with the Scrim theme",
        "On the iPod 4G: four greys, with two themes made for its screen",
        "Audiobook and podcast resume",
        "Plays videos on the Classic and Video",
        "Your library as stations on a radio dial",
        "Playback Report with stats and badges",
        "Playlist Engine that builds playlists from how your music sounds",
        "Arcade of click-wheel games",
        "Works with docks, USB DACs and car stereos"
      ],
      devices: ["ipod-classic", "ipod-video", "ipod-4g", "ipod-photo"],
      partial: ["ipod-mini"],
      requires: "Rockbox bootloader, for a first install",
      install: [
        "If the iPod has never run Rockbox, install the Rockbox bootloader first.",
        "Download the zip for your model from the latest release.",
        "Unzip it to the root of the iPod so `.rockbox` sits beside your music.",
        "Optional, on the Classic and Video: install the PodBox bootloader. It boots PodBox even with Hold on, and holding Menu at startup boots Apple\u2019s firmware.",
        "On first run PodBox builds its database and art cache. To update, unzip the new release over the old one."
      ],
      files: [
        { label: "iPod Classic 6G / 7G", file: "rockbox-ipod6g.zip", device: "ipod-classic" },
        { label: "iPod Video 5G / 5.5G", file: "rockbox-ipodvideo-5g.zip", device: "ipod-video" },
        { label: "iPod 4th gen (greyscale)", file: "rockbox-ipod4g.zip", device: "ipod-4g" },
        { label: "iPod Photo / Color", file: "rockbox-ipodcolor.zip", device: "ipod-photo" },
        { label: "iPod mini, 1st gen only", file: "rockbox-ipodmini1g.zip", device: "ipod-mini" },
        { label: "PodBox bootloader (Classic and Video)", file: "podbox-bootloader.zip" }
      ],
      links: [
        { label: "Download", url: "https://github.com/anthonyfletcher/podbox/releases/latest", icon: "download" },
        { label: "Bootloader", url: "https://github.com/anthonyfletcher/podbox/releases/tag/Bootloader", icon: "install" },
        { label: "More themes", url: "https://github.com/anthonyfletcher/podbox-themes", icon: "release" },
        { label: "Arcade IDE", url: "https://anthonyfletcher.github.io/podbox/ide/", icon: "info" },
        { label: "Source", url: "https://github.com/anthonyfletcher/podbox", icon: "source" }
      ]
    },

    {
      id: "rodbox",
      menu: ["Music", "Audiobooks", "Now Playing", "Update Now"],
      name: "RodBox",
      maker: "RodrigoM09",
      categories: ["players", "interfaces"],
      status: "experimental",
      version: "PB55",
      updated: "2026-11-15",
      github: "RodrigoM09/RodBox",
      stars: 0,
      license: "GPL, with separately licensed parts",
      basedOn: "podbox",
      blurb: "A carefully documented PodBox variant for the iPod Classic, with the Scrim theme and audiobooks that each remember their place. There’s no download: you build it yourself.",
      more: [
        "RodBox combines Rockbox, PodBox and Rockpod with its own changes, and its maker writes up every step as a numbered checkpoint. The one called PB55, from 15 November 2026, was built, installed and checked on the developer\u2019s own iPod, and passes all 37 of the project’s USB tests. Two later ones, PB56 and PB57, are experiments still being tried out, so PB55 is the one to go by.",
        "It was developed on a flash-modded iPod Classic 7th gen, and its maker promises nothing for other Classics, adapters, headsets or docks. There\u2019s no ready-made download: you build it from the source code yourself, which takes some programming know-how. The stable version lives on the `main` branch, and new work happens on `community`."
      ],
      features: [
        "PodBox music browsing with artwork rows",
        "Per-book audiobook progress and chapters",
        "Scrim theme built in",
        "Single, double and triple-click headset buttons",
        "Analyze Music Now: studies how your songs sound, on the iPod itself",
        "Storage-mode safeguards and USB fixes",
        "Mac tools for verified copies and library health checks"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "Rockbox bootloader, and a computer set up to build Rockbox from source",
      install: [
        "Read `BUILD.md`, `TESTING.md` and `RECOVERY.md` in the repository first.",
        "Back up your settings and audiobook progress.",
        "Build the `ipod6g` target and copy it to the iPod. Don\u2019t mix it with codecs or themes from an older build.",
        "A firmware update never replaces the bootloader."
      ],
      files: [],
      links: [
        { label: "Source", url: "https://github.com/RodrigoM09/RodBox", icon: "source" },
        { label: "Build guide", url: "https://github.com/RodrigoM09/RodBox/blob/main/docs/BUILD.md", icon: "docs" },
        { label: "Recovery guide", url: "https://github.com/RodrigoM09/RodBox/blob/main/docs/RECOVERY.md", icon: "docs" },
        { label: "Checkpoints", url: "https://github.com/RodrigoM09/RodBox/tags", icon: "release" }
      ]
    },

    {
      id: "spielbox",
      menu: ["Music", "Games", "Video", "Wikipedia"],
      name: "Spielbox",
      maker: "Zeyphers",
      categories: ["players", "games"],
      status: "beta",
      version: null,
      updated: "2026-12-11",
      github: "Zeyphers/spielbox",
      stars: 3,
      license: "GPL-2.0",
      basedOn: "podbox",
      blurb: "PodBox with a games carousel on the home screen: Undertale, DOOM, a block-building game, Rockbox’s classic games, emulators, a video player and an offline Wikipedia. Your music works as before.",
      more: [
        "Spielbox is a fork of PodBox, so everything PodBox does is still there: art beside every list, colors that follow the music, the Playlist Engine and the Playback Report. On top of that, Games on the home screen opens a cover-flow carousel. It has DOOM (bring your own WAD, or the free shareware one), PodCraft, a block-building game made for the click wheel, ten of Rockbox’s games, Parachute, and emulators for Game Boy and Game Boy Color, ZX Spectrum, Chip-8 and arcade Pac-Man. You supply the ROMs. A Video row plays MPEG files, and an offline Wikipedia reads packs you make on your computer from a Kiwix download.",
        "Undertale runs at about 30 frames a second on a Classic, but you need your own copy (version 1.08), and the Spielbox Setup app, out since 11 December 2026, converts it and copies it over. Super Mario 64 shows up in the list but doesn’t start until its build tool is released. Undertale, DOOM and PodCraft pause your music while they run.",
        "Its maker has tested everything on a real iPod Classic. The iPod Video builds have only been run in a simulator so far, and Undertale on the Video needs the 60 or 80 GB model. The first release came out on 7 December 2026."
      ],
      features: [
        "Games carousel on the home screen",
        "Undertale and DOOM, with your own game files",
        "PodCraft, a block-building game for the click wheel",
        "Game Boy, ZX Spectrum, Chip-8 and Pac-Man emulators",
        "Ten of Rockbox’s classic games, plus Parachute",
        "Video player for MPEG files",
        "Offline Wikipedia, searchable from the wheel",
        "Everything PodBox does"
      ],
      devices: ["ipod-classic"],
      partial: ["ipod-video"],
      devicesNote: "The iPod Video builds haven’t been tried on a real iPod yet, only in a simulator. Undertale on the Video needs the 60 or 80 GB model.",
      requires: "An iPod formatted for Windows (FAT32)",
      install: [
        "Download the Spielbox Setup app for Mac, Windows or Linux from the latest release, and plug in the iPod.",
        "Choose “Install or update Spielbox”. It copies Spielbox on, and adds the Rockbox bootloader if the iPod still runs Apple’s software.",
        "Use the app’s other rows to add Undertale, DOOM files, ROMs, videos and Wikipedia.",
        "Without the app: install the Rockbox bootloader with Rockbox Utility, ticking only Bootloader, then unzip the file for your model to the root of the iPod. Undertale still needs the app.",
        "Hold Menu and Select together for a second to leave any game."
      ],
      files: [
        { label: "Setup app for Mac", file: "spielbox-setup-macos.zip" },
        { label: "Setup app for Windows", file: "spielbox-setup-windows.exe" },
        { label: "Setup app for Linux", file: "spielbox-setup-linux" },
        { label: "iPod Classic 6G / 7G", file: "spielbox-ipod6g.zip", device: "ipod-classic" },
        { label: "iPod Video 5G / 5.5G", file: "spielbox-ipodvideo.zip", device: "ipod-video" }
      ],
      links: [
        { label: "Download", url: "https://github.com/Zeyphers/spielbox/releases/latest", icon: "download" },
        { label: "Showcase video", url: "https://www.youtube.com/watch?v=h5Y6hAM3iAQ", icon: "info" },
        { label: "Source", url: "https://github.com/Zeyphers/spielbox", icon: "source" }
      ]
    },

    {
      id: "rockwheel",
      name: "RockWheel",
      maker: "ssarkisy",
      categories: ["players", "interfaces", "games"],
      status: "stable",
      version: "3.1.0",
      updated: "2026-12-26",
      github: "ssarkisy/RockWheel",
      stars: null,
      license: "GPL-2.0-or-later",
      basedOn: "rockbox",
      rockboxThemes: false,
      blurb: "Rockbox rebuilt to feel like Apple’s iPod on the Video, Photo and Classic, and you keep syncing with Finder or iTunes. Adds Cover Flow, lyrics that follow the song, dark themes, FLAC and your synced videos.",
      more: [
        "RockWheel keeps Rockbox’s formats and EQ but swaps its interface for Apple-style menus and five themes of its own (Classic, Classic 5G, Modern, Neo and Dieter, each with a dark version), so Rockbox themes don’t apply. Music synced from Finder or iTunes and music you copy yourself share one library, and ratings and play counts for synced songs go back to your computer.",
        "Version 3.1, from 26 December 2026, plays the movies, TV shows, music videos and video podcasts you sync, on the iPod Video and Classic. It remembers where you stopped. Videos need to be H.264 (Baseline) with AAC sound, up to 640 × 480; the advanced guide shows how to convert others. It also lets a computer play its sound through the iPod, tried only with a Mac so far. The 3.0 series added Smart Mixes, Listening History with yearly Highlights, smart playlists made on the iPod and a Control Center.",
        "A free app for Mac, Windows and Linux installs it and keeps it up to date. On Mac and Windows it can also send your plays to Last.fm. The iPod Classic is in beta: its maker has tested one 120 GB model with a flash card, and not the 80 or 160 GB ones or an original hard drive. RockWheel needs a FAT32 iPod, and converting a Mac-formatted one erases it."
      ],
      features: [
        "Sync with Finder or iTunes, with ratings and play counts going back",
        "Plays synced movies and TV shows (Video and Classic)",
        "Cover Flow across synced and copied albums",
        "Large Lyrics, Up Next, Play Next and Play Last",
        "Smart Mixes, smart playlists and yearly listening Highlights",
        "Podcast speeds, audiobook resume and chapters",
        "Five themes with dark versions, and Night Mode",
        "Menus in more than forty languages",
        "Installer app for Mac, Windows and Linux"
      ],
      devices: ["ipod-video", "ipod-photo"],
      partial: ["ipod-classic"],
      devicesNote: "The iPod Classic is in beta. Videos play on the Video and Classic, not on the Photo.",
      requires: "A FAT32-formatted iPod with Apple’s latest software for it: 1.3 on the Video, 1.2.1 on the Photo",
      install: [
        "Sync once to save your ratings and play counts, and back up anything you copied by hand.",
        "Update Apple’s software in Finder or iTunes first. On a Classic this matters most: updating it later removes RockWheel’s bootloader.",
        "Download the RockWheel app for Mac, Windows or Linux and choose Install. It keeps an existing Rockbox folder as `.rockbox-old-` plus the date.",
        "On a Mac-formatted iPod, the Mac app can convert it to FAT32 after you type `ERASE`. That erases the iPod. For a Video or Photo on Windows, Restore it in iTunes first instead.",
        "When the app has ejected the iPod, unplug it, connect it again and Sync in Finder or iTunes. Don’t choose Restore: it removes RockWheel.",
        "To update later, connect the iPod and choose Update in the app."
      ],
      wayBack: "Apple’s firmware stays on the iPod: slide Hold on while it starts to use it. To remove RockWheel for good, choose Remove RockWheel in the app; your music stays. On a Classic, do that before any Restore in Finder or iTunes. Restoring erases the iPod.",
      files: [
        { label: "Mac app (macOS 11 or later)", file: "RockWheel-mac.dmg" },
        { label: "Windows app (10 or 11, 64-bit)", file: "RockWheel-windows-setup.exe" },
        { label: "Linux app (64-bit)", file: "RockWheel-linux-x86_64.AppImage" }
      ],
      links: [
        { label: "Download", url: "https://github.com/ssarkisy/RockWheel/releases/latest", icon: "download" },
        { label: "What’s new in 3.1", url: "https://github.com/ssarkisy/RockWheel/releases/tag/v3.1.0", icon: "release" },
        { label: "Advanced guide", url: "https://github.com/ssarkisy/RockWheel/blob/main/docs/advanced.md", icon: "docs" },
        { label: "Source", url: "https://github.com/ssarkisy/RockWheel", icon: "source" },
        { label: "Installer source", url: "https://github.com/ssarkisy/RockWheel-Installer", icon: "source" }
      ]
    },

    {
      id: "prokbox5g",
      name: "ProkBox5g",
      maker: "prokopto-dev",
      categories: ["players", "interfaces"],
      status: "experimental",
      version: "0.9.0",
      updated: "2026-11-17",
      github: "prokbox/prokbox5g",
      stars: null,
      license: "GPL-2.0-or-later",
      basedOn: "rockbox",
      rockboxThemes: false,
      blurb: "A Rockbox fork for the iPod Video only, styled after the iPod classic\u2019s last software. Drag music on and off with no sync app, with audiobooks, podcasts and video.",
      more: [
        "ProkBox5g swaps Rockbox\u2019s hundreds of options for a short settings list and its own interface, so Rockbox themes don\u2019t apply. It plays almost every format through a 24-bit output, keeps your place in every audiobook with a choice of speed, and plays H.264 video once converted with the free converter that comes with it.",
        "0.9.0 is a pre-release. It\u2019s in daily use on one modded player (flash, 64 MB, 3,000 mAh battery, USB-C), and hard-drive and 32 MB players should work but haven\u2019t been tested. One zip fits every iPod Video, and the first start asks which battery is fitted. The project says it\u2019s developed with the help of AI coding assistants, with a person reviewing and testing every change."
      ],
      features: [
        "Drag-and-drop music over USB, no sync app",
        "Reads music a computer sync already put on the iPod",
        "Audiobooks with chapters, saved places and speeds",
        "H.264 video at 320 \u00d7 240, with a converter",
        "Sound Check, 22 EQ presets and 24-bit output",
        "Menus in English, German, Dutch and Japanese"
      ],
      devices: ["ipod-video"],
      partial: [],
      requires: "A computer to run `ipodpatcher` once, from the release",
      install: [
        "Back up your music. Only one kind of modded player has been tested so far.",
        "Download `ProkBox5g-0.9.0.zip` and check it against the release\u2019s `SHA256SUMS`.",
        "Follow the project\u2019s Getting started guide, which installs it with the bundled `ipodpatcher`. It takes about 20 minutes, once.",
        "On first start, tell it which battery is fitted. Later updates are a matter of copying files."
      ],
      wayBack: "Apple\u2019s firmware stays on the iPod: slide Hold on and restart, or hold Menu as it starts. The project\u2019s Going back guide covers every way back, up to a full restore.",
      files: [
        { label: "Every iPod Video", file: "ProkBox5g-0.9.0.zip", device: "ipod-video" }
      ],
      links: [
        { label: "Download", url: "https://github.com/prokbox/prokbox5g/releases", icon: "download" },
        { label: "Getting started", url: "https://prokbox.github.io/prokbox5g/guide/getting-started/", icon: "install" },
        { label: "Features", url: "https://prokbox.github.io/prokbox5g/features/", icon: "info" },
        { label: "Going back to Apple\u2019s firmware", url: "https://prokbox.github.io/prokbox5g/guide/going-back/", icon: "docs" },
        { label: "Source", url: "https://github.com/prokbox/prokbox5g", icon: "source" }
      ]
    },

    {
      id: "repriseos",
      menu: ["Music", "Up Next", "Equalizer", "Settings"],
      name: "RepriseOS",
      maker: "lgreitis",
      family: "stock",
      categories: ["players", "audio"],
      status: "experimental",
      version: "0.5.5",
      updated: "2026-12-14",
      github: "lgreitis/osos-lab",
      stars: 64,
      license: "GPL-3.0",
      suggestedBy: "u/No_Shock_2308",
      blurb: "Apple’s own iPod Classic firmware with add-ons you choose: dark mode and themes, a custom equalizer, FLAC, Play Next, album artists, homebrew games and no EU volume cap. It isn’t a Rockbox fork or skin.",
      more: [
        "RepriseOS starts from Apple\u2019s 2.0.5 firmware and adds to it, so the menus, the database and syncing with Finder or iTunes stay as they were. A modified Rockbox bootloader starts it, and you can still pick Apple\u2019s firmware or Rockbox at power-on. Its makers say the same 2.0.5 file is used on every supported Classic, even one running older Apple firmware, so a 6th or 6.5th gen doesn\u2019t need the newer-firmware guide first.",
        "Since version 0.4 its features come as extensions, small add-ons you pick in the installer’s catalog or switch off again. It works on iPods formatted for Windows (FAT32) or for Mac (HFS+). It’s still experimental. A 0.6.0 beta came out on 29 December 2026; 0.5.5 is the current regular release."
      ],
      features: [
        "Dark mode, accent colors and themes",
        "Equalizer with a custom five-band preset",
        "FLAC, Opus and Ogg Vorbis playback",
        "Play Next, Play Last and Up Next",
        "Browse by album artist",
        "Homebrew games and apps",
        "No EU volume limit",
        "Boots Apple’s firmware or Rockbox too"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "An iPod Classic, and a Mac, Windows or Linux computer for the installer",
      install: [
        "Back up the iPod. Music and Apple\u2019s firmware are kept, but back up anyway.",
        "Download the RepriseOS installer for your computer and open it.",
        "Choose `iPod_38.2.0.5.ipsw` and follow the app\u2019s steps to put the iPod in DFU mode.",
        "The installer downloads RepriseOS and sets it up for your iPod. Add more features later with Manage extensions.",
        "At power-on, hold nothing for RepriseOS, Menu for Apple\u2019s firmware, or Play/Pause for Rockbox if you installed it."
      ],
      wayBack: "Choose Uninstall RepriseOS in the installer. It puts Apple’s bootloader back and your music stays. To keep using Rockbox afterwards, install its standard bootloader with Rockbox Utility.",
      files: [
        { label: "iPod Classic 6G, 6.5G and 7G", file: "iPod_38.2.0.5.ipsw", device: "ipod-classic" }
      ],
      links: [
        { label: "Download", url: "https://repriseos.com/download/", icon: "download" },
        { label: "Extensions", url: "https://repriseos.com/extensions/", icon: "info" },
        { label: "FAQ", url: "https://repriseos.com/faq/", icon: "docs" },
        { label: "Installer source", url: "https://github.com/RepriseOS/installer", icon: "source" },
        { label: "Firmware source", url: "https://github.com/lgreitis/osos-lab", icon: "source" }
      ]
    },

    {
      id: "pixo-plus",
      menu: ["Music", "Podcasts", "Audiobooks", "Playing Queue"],
      name: "Pixo Plus",
      maker: "Rosselman",
      family: "stock",
      categories: ["players", "audio"],
      status: "beta",
      version: "1.4.0",
      updated: "2026-12-27",
      github: "Rosselman/ipod-mini-pixo-plus",
      stars: null,
      license: "MIT",
      blurb: "Apple’s last iPod mini firmware with 47 additions patched in: gapless playback, an equalizer that doesn’t distort, Play Next, library search, lyrics and a clock screensaver. For the 2nd-gen mini, with the 1st gen now experimental.",
      more: [
        "Pixo Plus, called Pixo OS 1.4.1 Plus until recently, starts from Apple’s own 1.4.1 firmware, so the menus and syncing with Finder or iTunes stay as they were. Nothing from Apple is in the download: you patch your own copy of the firmware, in a web page that runs on your computer, a small app or a Python script. It works on minis formatted for Mac or Windows, and on ones refitted with CompactFlash, SD or iFlash storage. It builds on sd-zhang’s ipod-enhanced project.",
        "It’s tested on the 2nd-generation mini (2005). Support for the 1st generation (2004) is experimental: it has been checked in an emulator, and the maker is asking owners to report back. Both carry the model number A1051; the 2nd gen has its capacity engraved on the back and click-wheel labels in the color of its case. The patcher tells them apart by itself.",
        "Version 1.4.0, from 27 December 2026, adds the screensaver, an equalizer with presets and a switch for the EU volume cap. The patcher apps aren’t code-signed, so macOS and Windows may warn you before opening them."
      ],
      features: [
        "Gapless playback for AAC, MP3 and Apple Lossless",
        "Equalizer with nine presets that doesn’t distort",
        "Play Next, Play Last and a live Playing Queue",
        "Search across artists, albums and songs",
        "Embedded lyrics on Now Playing",
        "Podcasts and audiobooks on their own shelves, with chapters",
        "Clock screensaver and battery percentage",
        "Menus in six languages"
      ],
      devices: [],
      partial: ["ipod-mini"],
      devicesNote: "Tested on the 2nd-generation mini (2005). The 1st generation (2004) is experimental and has only been checked in an emulator.",
      requires: "An iPod mini, Apple’s 1.4.1 firmware file for it, and iTunes or Finder to install it",
      install: [
        "Back up your music, and charge the iPod to at least half.",
        "Download Apple’s original 1.4.1 file: `iPod_7.1.4.1.ipsw` for the 2nd gen, `iPod_3.1.4.1.ipsw` for the 1st gen, or `iPod_6.1.4.1.ipsw` for a 1st gen sold by HP. The project’s README links to them on Apple’s own servers.",
        "Patch that file with the project’s browser patcher, which runs on your own computer, or with its one-click app.",
        "Connect the iPod and open iTunes, or Finder on a Mac. Hold Option (Mac) or Shift (Windows), click Update to keep your music, and choose the patched file.",
        "Check that Settings › About says `1.4.1 Plus`."
      ],
      wayBack: "Keep Apple’s original firmware file. To go back, hold Option or Shift in iTunes or Finder, click Update or Restore, and choose it. Restore erases the iPod.",
      files: [
        { label: "The patch, 2nd gen", file: "pixo-plus-v1.4.0-mini2g.ipepatch" },
        { label: "The patch, 1st gen (experimental)", file: "pixo-plus-v1.4.0-mini1g.ipepatch" },
        { label: "Apple’s firmware for the 2nd gen, which you patch", file: "iPod_7.1.4.1.ipsw" },
        { label: "Apple’s firmware for the 1st gen, which you patch", file: "iPod_3.1.4.1.ipsw" }
      ],
      links: [
        { label: "Download", url: "https://github.com/Rosselman/ipod-mini-pixo-plus/releases/latest", icon: "download" },
        { label: "Browser patcher", url: "https://rosselman.github.io/ipod-mini-pixo-plus/web/", icon: "install" },
        { label: "User manual", url: "https://github.com/Rosselman/ipod-mini-pixo-plus/blob/main/docs/USER_MANUAL.md", icon: "docs" },
        { label: "Manual en espa\u00f1ol", url: "https://github.com/Rosselman/ipod-mini-pixo-plus/blob/main/docs/MANUAL_DE_USUARIO.md", icon: "docs" },
        { label: "Source", url: "https://github.com/Rosselman/ipod-mini-pixo-plus", icon: "source" }
      ]
    },

    {
      id: "revisionos",
      menu: ["Music", "Lyrics", "Extensions", "Games"],
      name: "RevisionOS",
      maker: "0xAu (aurelian-th)",
      family: "stock",
      basedOn: "repriseos",
      categories: ["players", "audio", "interfaces", "games"],
      status: "beta",
      version: "1.81.0",
      updated: "2026-12-23",
      github: "aurelian-th/ipod-things",
      stars: 4,
      license: "GPL-3.0",
      blurb: "Apple’s iPod Classic firmware with features you switch on as add-ons: FLAC (up to 24-bit/192 kHz), Opus and more, listening stats, synced lyrics, dark mode and themes, drag-and-drop music without iTunes, wired car audio and a few games.",
      more: [
        "RevisionOS keeps Apple\u2019s 2.0.5 firmware on the iPod and loads features as `.rvx` extensions, which you turn on or off under Settings > Utilities > Extensions. Its makers say extensions that are off aren\u2019t loaded and use no memory. It builds on the RevolaOS core and RepriseOS.",
        "The project counts 39 extensions, among them Folder Sync (copy music into `/Music/` and the iPod builds its own library), Car Audio (for car stereos, over USB), Night Shift, Album Artists, a playback queue, equalizer, crossfeed and compressor. Native `.eapp` games and apps such as Doodle Jump, Plants vs. Zombies, 2048 and Dice go in `/Revision/Games/` and `/Revision/Apps/`.",
        "It only works on iPods formatted for Windows (FAT32), not Mac-formatted ones. On a 6th gen (80 GB or thick 160 GB) the remote and headset microphone still don\u2019t work, because that board lacks the chip for them. The repository doesn\u2019t include Apple\u2019s firmware: you supply your own `iPod_38.2.0.5.ipsw`. Most extensions are marked beta."
      ],
      features: [
        "Native FLAC up to 24-bit/192 kHz, plus Opus, Ogg Vorbis and WavPack",
        "Listening Stats with a year in review and Last.fm logs",
        "Synced and embedded lyrics",
        "Dark mode, accent colours and themes",
        "Drag-and-drop music sync without iTunes",
        "Wired USB car audio",
        "Games such as Doodle Jump, Plants vs. Zombies and 2048",
        "Boots Apple’s firmware or Rockbox too"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "An iPod Classic 6G, 6.5G or 7G formatted for Windows (FAT32), a direct USB cable, and your own copy of `iPod_38.2.0.5.ipsw`",
      install: [
        "Back up your music and iPod data.",
        "Open Revision Manager on your Mac, Windows or Linux computer and choose your `iPod_38.2.0.5.ipsw`.",
        "Pick the extensions, games and apps to bundle, or start with the recommended set.",
        "Put the iPod in DFU mode (Hold off, then hold Menu and Select for about 12 seconds until the screen goes black) and follow the app\u2019s steps. It backs up the iPod\u2019s NOR flash first.",
        "Eject, restart, and turn features on under Settings > Utilities > Extensions. Coming from RepriseOS or RevolaOS, use Revision Manager\u2019s Migrate instead."
      ],
      wayBack: "Apple\u2019s firmware stays on the iPod: hold Menu at power-on to start it, Previous to start RevisionOS with every extension off, or Play/Pause for Rockbox if it\u2019s installed. A crashing extension is turned off on the next start, and you can delete its `.rvx` file from `/Revision/Extensions/`.",
      files: [
        { label: "iPod Classic 6G, 6.5G and 7G", file: "iPod_38.2.0.5.ipsw", device: "ipod-classic" }
      ],
      links: [
        { label: "Install guide", url: "https://github.com/aurelian-th/ipod-things/blob/main/docs/install.md", icon: "install" },
        { label: "Extensions", url: "https://github.com/aurelian-th/ipod-things/blob/main/docs/extensions.md", icon: "docs" },
        { label: "Recovery and boot keys", url: "https://github.com/aurelian-th/ipod-things/blob/main/docs/recovery.md", icon: "docs" },
        { label: "Releases", url: "https://github.com/aurelian-th/ipod-things/releases", icon: "release" },
        { label: "Source", url: "https://github.com/aurelian-th/ipod-things", icon: "source" }
      ]
    },

    {
      id: "rainbos-4g",
      menu: ["Music", "Up Next", "Lyrics", "Settings"],
      name: "RainbOS 4G",
      maker: "The RainbOS project",
      family: "stock",
      categories: ["players", "audio"],
      status: "stable",
      version: "0.5.0",
      updated: "2026-12-09",
      github: "rainbos-ipod/rainbos-4g",
      stars: 7,
      license: "GPL-3.0",
      blurb: "Apple’s own software for the black-and-white iPod 4th gen, with its old bugs fixed and features you pick: gapless playback, album art, lyrics, Up Next and more. You keep syncing the way you always have.",
      more: [
        "RainbOS keeps Apple’s 3.1.1 software, so the menus, syncing and playback you know stay the same. Every install fixes Apple’s distorting equalizer presets, very long audiobooks, WAV files that cut off early and shuffle on big libraries (up to 28,000 songs).",
        "Everything else is optional. Each feature is a small file you tick in the installer, and you can add or remove it later. If one crashes, the iPod names it and leaves it out at the next start. Album covers are turned into small grey pictures ahead of time, so songs start as quickly as before.",
        "It’s only for the 4th gen with the black-and-white screen, not the Photo or color 4th gen. The project was inspired by RepriseOS, which does something similar for the Classic."
      ],
      features: [
        "Equalizer presets without the distortion, plus a custom one",
        "Gapless playback",
        "Album art and lyrics on Now Playing",
        "Up Next, with Play Next and Play Last",
        "Browse by album artist",
        "Chapters for podcasts and audiobooks",
        "Crossfeed, mono audio and a volume limit",
        "An installer that saves a copy of your iPod’s software first"
      ],
      devices: ["ipod-4g"],
      partial: [],
      devicesNote: "Black-and-white screen only. The 4th gen with a color screen isn’t supported.",
      requires: "Apple’s software 3.1.1 on the iPod, and a Mac (macOS 10.13 or later), Linux or Windows computer",
      install: [
        "Back up your music, and update the iPod to Apple’s 3.1.1 if it isn’t on it yet.",
        "Download the RainbOS iPod Installer. The Mac and Linux apps are in the latest release; the Windows app is a beta, further down the releases list.",
        "Put the iPod in disk mode: hold Menu and the center button until the Apple logo shows, then hold the center button and Play. Plug it in.",
        "The app asks for Apple’s `iPod_4.3.1.1.ipsw`. Click Get it from Apple, then come back.",
        "Tick the features you want and click Install. The app tells you when to eject. On Windows, a Mac-formatted iPod has to be restored first, which erases it."
      ],
      wayBack: "Plug the iPod in, open the installer and choose Put back a saved copy. Your music stays. If a feature misbehaves, hold Menu and Play while the iPod starts to run without any of them.",
      files: [
        { label: "Mac installer", file: "RainbOS-iPod-Installer-0.6.4-mac-universal.dmg" },
        { label: "Linux installer", file: "RainbOS-iPod-Installer-0.6.4-linux-x86_64.AppImage" }
      ],
      links: [
        { label: "Download", url: "https://github.com/rainbos-ipod/rainbos-ipod-installer/releases/latest", icon: "download" },
        { label: "Install guide", url: "https://github.com/rainbos-ipod/rainbos-ipod-installer#install-rainbos", icon: "install" },
        { label: "Windows beta", url: "https://github.com/rainbos-ipod/rainbos-ipod-installer/releases", icon: "release" },
        { label: "All features", url: "https://github.com/rainbos-ipod/rainbos-extensions#use-them", icon: "docs" },
        { label: "Source", url: "https://github.com/rainbos-ipod/rainbos-4g", icon: "source" }
      ]
    },

    {
      id: "denpod",
      menu: ["Music", "Podcasts", "Audiobooks", "Games"],
      name: "DenPod",
      maker: "deandromi",
      family: "scratch",
      categories: ["players", "interfaces", "games"],
      status: "beta",
      version: "0.2.0",
      updated: "2026-12-26",
      github: "deandromi/DenPod",
      stars: null,
      license: "GPL-2.0",
      blurb: "A brand new system for the iPod Classic, written from scratch with its own look and a Mac app to match. It’s built around albums and artists, and runs on a Mac-formatted iPod. You need a Mac to use it.",
      more: [
        "DenPod isn’t a Rockbox fork or a patch on Apple’s firmware. It comes from the maker of Helikon OS, who stopped that project in December 2026 to work on this one. It plays FLAC, Apple Lossless, WAV, AIFF, MP3 and AAC without gaps, along with podcasts and audiobooks. Version 0.2, from 26 December 2026, adds lyrics beside a spinning turntable, songs that sound alike and several ways to listen without distractions.",
        "Music goes on through the DenPod app, not by dragging files or syncing with Finder. The app also installs updates, edits playlists and follows podcasts. There’s no Windows version.",
        "It’s young: the first release came out on 14 December 2026. Installing it erases the iPod. The project says its latest setup steps still need a full run on a real iPod, and that Classics can have battery and storage quirks, so back up first."
      ],
      features: [
        "Its own interface, with albums and artists up front",
        "Gapless FLAC, Apple Lossless, WAV, AIFF, MP3 and AAC",
        "Timed lyrics you can scroll to jump around a song",
        "Find Similar and a Mood Compass, worked out offline",
        "Ten-band equalizer and ReplayGain",
        "Podcasts and audiobooks",
        "Sudoku, 2048, Chess and two music games",
        "Mac app for music, podcasts and updates"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "A Mac with macOS 26 or later, and a real 30-pin USB cable",
      install: [
        "Back up everything on the iPod. Installing DenPod erases it.",
        "Download `DenPod-macOS.dmg` from the latest release and copy DenPod to Applications. The app isn’t signed with Apple, so macOS may block it; the project’s README has the command that allows it.",
        "Open DenPod and choose Set up my iPod. Check that it has picked the right disk, and choose the verified backup.",
        "Keep the iPod connected and follow the app’s steps to put it in DFU mode.",
        "Add music with the DenPod app. Don’t drag songs over in Finder."
      ],
      wayBack: "The project doesn’t describe a way to remove DenPod yet, and Apple’s firmware isn’t kept beside it. Ask on the project’s Issues page before you install if you may want to go back, and keep the backup the app makes.",
      files: [
        { label: "Mac app, with the firmware inside", file: "DenPod-macOS.dmg", device: "ipod-classic" }
      ],
      links: [
        { label: "Download", url: "https://github.com/deandromi/DenPod/releases/latest", icon: "download" },
        { label: "Install guide", url: "https://github.com/deandromi/DenPod#installation", icon: "install" },
        { label: "Issues", url: "https://github.com/deandromi/DenPod/issues", icon: "info" },
        { label: "Source", url: "https://github.com/deandromi/DenPod", icon: "source" }
      ]
    },

    {
      id: "classic-6g-newer-firmware",
      menu: ["SysCFG", "DFU", "2.0.2", "128 GB+"],
      name: "7th gen firmware on a 6th gen Classic",
      maker: "Olsro",
      family: "stock",
      categories: ["tools"],
      status: "experimental",
      version: "Guide",
      updated: "2025-08-24",
      github: null,
      stars: null,
      license: null,
      suggestedBy: "u/Lord_Voltan",
      blurb: "A guide to running Apple\u2019s newer 7th gen firmware (2.0.2 to 2.0.5) on a 6th or 6.5th gen Classic board. The point is to lift the 128 GB limit, so bigger flash mods work on Apple\u2019s firmware.",
      more: [
        "The 6th gen Classic is stuck on firmware 1.1.2 and the 6.5th gen on 2.0.1, and both only see 128 GB. The guide edits the iPod\u2019s SysCFG, a hidden settings area that holds its serial number, hardware version and firmware ID, so iTunes accepts a newer firmware. 2.0.2 is the main target and feels like 2.0.1; 2.0.4 is the one to pick for Rockbox dual boot.",
        "It erases the iPod, and a wrong SysCFG edit can leave it half bricked. Back up the original SysCFG first: that backup is the way back. On a 6th gen, the remote and headset microphone don\u2019t work on the newer firmware. If you sell a modded iPod, say so.",
        "You don\u2019t need this guide to run RepriseOS: its makers say the installer handles 6th and 6.5th gen boards without it."
      ],
      features: [
        "Removes the 128 GB limit on Apple\u2019s firmware",
        "Works on the 80, 120 and 160 GB thick Classics",
        "Opens the way to Rockbox dual boot on 2.0.4"
      ],
      devices: ["ipod-classic"],
      partial: [],
      requires: "A Windows PC, iTunes 12.10.11, Rockbox Utility, the iPod SysCFG Editor and a custom Rockbox build with flashing tools (all linked from the guide)",
      install: [
        "Back up your music. The iPod is wiped.",
        "Follow the guide to back up the original SysCFG.",
        "Edit the SysCFG values the guide gives for your model.",
        "Restore the newer firmware in DFU mode with iTunes 12.10.11."
      ],
      wayBack: "Write your SysCFG backup back to the iPod, then restore Apple\u2019s original firmware in DFU mode. The guide lists the stock values if the backup is lost.",
      files: [],
      links: [
        { label: "Guide", url: "https://github.com/Olsro/reddit-ipod-guides/blob/main/guides/ipod6g-flash-more-recent-firmwares.md", icon: "docs" },
        { label: "Video walkthrough (Parts Plus Pods)", url: "https://www.youtube.com/watch?v=_RqaiXN-F3Y", icon: "info" },
        { label: "Demo on a 6.5G (AnalogueEars)", url: "https://www.youtube.com/shorts/JglLyb7tq2E", icon: "info" }
      ]
    },

    {
      id: "ipod-sun",
      menu: ["DFU", "Read memory", "Write memory", "Run code"],
      name: "ipod_sun",
      maker: "CUB3D",
      family: "stock",
      categories: ["tools"],
      status: "experimental",
      version: "Source only",
      updated: null,
      github: "CUB3D/ipod_sun",
      stars: 97,
      license: "GPL-3.0",
      blurb: "A developer tool that gets custom code running on the iPod nano 6th and 7th generation, the two nanos Rockbox has never reached. It’s a way in for developers, not a music player.",
      more: [
        "ipod_sun uses two bugs in Apple’s firmware to get past the check that normally blocks modified software. It builds a patched copy of Apple’s firmware, which you load onto the nano in DFU (recovery) mode. After that, a computer can read and change the nano’s memory and run its own code over USB.",
        "This is a tool for developers, not a player firmware. Running the wrong code can permanently brick the iPod, and some nanos won’t go into DFU mode with a worn battery."
      ],
      features: [
        "Lets a computer read and write the nano’s memory and run code over USB",
        "Tools to copy the nano’s boot code and decrypt Apple’s firmware",
        "For the nano 6th gen and the mid-2015 nano 7th gen"
      ],
      devices: ["ipod-nano-6g", "ipod-nano-7g"],
      partial: [],
      requires: "Developer tools on your computer: Rust, Python (with pyfatfs and fonttools) and the arm-none-eabi-gcc compiler",
      install: [
        "Install the Python packages `pyfatfs` and `fonttools`, plus `arm-none-eabi-gcc`.",
        "Build the patched firmware with `cargo r --release -- --device=nano7-refresh`.",
        "Flash the resulting `Firmware-repack.MSE` over DFU."
      ],
      files: [
        { label: "Built locally", file: "Firmware-repack.MSE" }
      ],
      links: [
        { label: "Source", url: "https://github.com/CUB3D/ipod_sun", icon: "source" },
        { label: "freemyipod wiki", url: "https://freemyipod.org/wiki/Ipod_sun", icon: "docs" }
      ]
    },

    {
      id: "ipodlinux",
      menu: ["Podzilla", "Loader2", "Games", "Tools"],
      name: "iPodLinux",
      maker: "iPodLinux Project",
      family: "scratch",
      categories: ["players", "games"],
      status: "archived",
      version: "Final",
      updated: null,
      github: null,
      stars: null,
      license: "GPL-2.0",
      blurb: "The project that first got Linux running on an iPod, with its own menus (called Podzilla) and add-ons for them. No longer developed; listed for collectors.",
      more: [
        "A small boot menu, Loader2, lets you choose between Apple’s firmware and Linux at power-on. Use a spare iPod: the installer rearranges the drive and can leave it needing a restore."
      ],
      features: [
        "Podzilla menus with games and tools",
        "Choose Apple’s firmware or Linux at power-on"
      ],
      devices: ["ipod-3g", "ipod-4g", "ipod-photo", "ipod-mini"],
      partial: ["ipod-nano-1g", "ipod-video"],
      requires: "A Windows PC for the installer",
      install: [
        "Download the installer from the project archive.",
        "Follow it to partition the iPod and add Loader2."
      ],
      files: [],
      links: [
        { label: "Archive", url: "https://sourceforge.net/projects/ipodlinux/files/", icon: "download" },
        { label: "Project page", url: "https://sourceforge.net/projects/ipodlinux/", icon: "info" }
      ]
    }
  ],

  /*
   * LIBRARY APPS: software on your computer or phone that puts music on an iPod.
   * Same fields as firmware, plus:
   *   platforms    from `platforms` above
   *   price        short text, e.g. "Free", "Paid", "Free, open source"
   *   devices      iPods it can sync. Leave empty and set `devicesNote` if the
   *                developer doesn't publish a list.
   *   draft        true hides the entry until it is filled in
   */
  apps: [
    {
      id: "finder-itunes",
      name: "Finder & iTunes",
      maker: "Apple",
      suggestedBy: "u/Lord_Voltan",
      pinned: true,
      platforms: ["macOS", "Windows"],
      price: "Free",
      status: "stable",
      version: null,
      updated: null,
      github: null,
      stars: null,
      license: "Proprietary",
      blurb: "Apple’s own sync. On a Mac, Finder syncs an iPod from the Music app. On Windows, iTunes still handles click-wheel iPods.",
      more: [
        "If a recent iTunes for Windows won’t see your iPod, try iTunes 12.10.11, the last version for Windows 7 and 8.1 and still offered by Apple. People report fewer connection problems with the 12.10 releases (u/Lord_Voltan had luck with 12.10.2, which Apple no longer offers; avoid unofficial download mirrors). On an older Mac, Apple still offers iTunes 12.8.3.",
        "It’s the baseline every other app here is measured against: music it syncs always shows up in Apple’s firmware. It only syncs from one library per computer, and it won’t convert formats it can’t play, so FLAC has to be converted first."
      ],
      features: [
        "Syncs music, podcasts, audiobooks, photos and video",
        "Restores and updates Apple’s firmware",
        "Enables disk mode, which most other apps here need"
      ],
      devices: ["ipod-1g2g", "ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-classic", "ipod-mini", "ipod-nano-1g", "ipod-nano-2g", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g", "ipod-nano-6g", "ipod-nano-7g"],
      partial: [],
      install: [
        "Mac: connect the iPod and select it in the Finder sidebar.",
        "Windows: install iTunes, connect the iPod, and click the iPod icon.",
        "Choose what to sync, and tick “Enable disk use” if you plan to use another app or Rockbox."
      ],
      links: [
        { label: "iPod support", url: "https://support.apple.com/ipod", icon: "docs" },
        { label: "iTunes for Windows", url: "https://www.apple.com/itunes/", icon: "download" },
        { label: "iTunes 12.10.11 for Windows (64-bit)", url: "https://support.apple.com/106372", icon: "download" },
        { label: "iTunes 12.8.3 for older Macs", url: "https://support.apple.com/106374", icon: "download" }
      ]
    },

    {
      id: "iopenpod",
      name: "iOpenPod",
      maker: "TheRealSavi",
      platforms: ["macOS", "Windows", "Linux"],
      price: "Free, open source",
      status: "stable",
      version: null,
      updated: null,
      github: "TheRealSavi/iOpenPod",
      stars: 527,
      license: "GPL-3.0-or-later",
      blurb: "A free, open source iTunes replacement for every platform. It syncs music, edits playlists and tags, and shows you every change before it writes to the iPod.",
      more: [
        "iOpenPod converts audio and video during sync, so FLAC libraries work on stock firmware. It also installs click-wheel games, syncs podcasts, sends your plays to Last.fm or ListenBrainz, and backs up and restores the whole iPod. It’s under active development, and the team is still working out how parts of the iPod’s software behave as it goes."
      ],
      features: [
        "Review changes before every sync",
        "Smart playlists with rules",
        "Converts audio and video on the way in",
        "Click-wheel game installs",
        "Podcasts, photos, Last.fm and ListenBrainz scrobbling",
        "Full device backup and restore"
      ],
      devices: ["ipod-1g2g", "ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-classic", "ipod-mini", "ipod-nano-1g", "ipod-nano-2g", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g", "ipod-nano-6g", "ipod-nano-7g"],
      partial: [],
      install: [
        "Download the build for your computer, or get it from the Microsoft Store, or run `uv tool install iopenpod`.",
        "Connect the iPod with disk use enabled.",
        "Pick your library, review the changes, and sync."
      ],
      links: [
        { label: "Download", url: "https://github.com/TheRealSavi/iOpenPod/releases/latest", icon: "download" },
        { label: "Website", url: "https://iopenpod.com", icon: "info" },
        { label: "Source", url: "https://github.com/TheRealSavi/iOpenPod", icon: "source" }
      ]
    },

    {
      id: "stonepod",
      name: "Stonepod",
      maker: "Stonepod",
      platforms: ["iPhone", "Web"],
      price: "Free beta",
      status: "beta",
      version: null,
      updated: null,
      github: null,
      stars: null,
      blurb: "A 3D click-wheel music player for iPhone that also manages a real iPod over a cable and adapter: browse it, back it up, and add or remove songs.",
      more: [
        "The player recreates the wheel with click sounds and haptics, and plays from Apple Music, radio, podcasts, iCloud Drive or a Navidrome or Subsonic server.",
        "Stonepod Web does the iPod side from a computer browser. Chrome and Edge can do everything; Safari and Firefox can only read the iPod. Backups made in the app or on the web can be put back on the iPod."
      ],
      features: [
        "3D click wheel with haptics",
        "Browse an iPod’s music, photos and video",
        "Back up and check the library",
        "Add and remove songs, rename the iPod",
        "Works from the browser, no install"
      ],
      devices: [],
      partial: [],
      devicesNote: "Reads most iPods. Adding and removing songs works on many models; the app shows what yours supports.",
      install: [
        "iPhone: join the TestFlight beta and connect the iPod with its cable and an adapter.",
        "Computer: open Stonepod Web in Chrome or Edge and connect the iPod."
      ],
      links: [
        { label: "Join the beta", url: "https://testflight.apple.com/join/rmyTSJ1K", icon: "install" },
        { label: "Stonepod Web", url: "https://saveyouripod.com/en/ipod-sync/", icon: "info" },
        { label: "Reddit thread", url: "https://www.reddit.com/r/ipod/comments/1xxtgw1/stonepod_a_3d_music_player_ipod_manager_and_more/", icon: "docs" }
      ]
    },

    {
      id: "swinsian",
      name: "Swinsian",
      maker: "Swinsian",
      platforms: ["macOS"],
      price: "Paid",
      status: "stable",
      version: null,
      updated: null,
      github: null,
      stars: null,
      license: "Proprietary",
      blurb: "A fast, lightweight Mac music player built for large libraries, with iPod sync for classic iPods.",
      more: [
        "Swinsian handles FLAC, Opus and other formats the Music app won’t touch, and keeps a big library quick to search. Turn on disk use for the iPod before you sync; Swinsian’s FAQ walks through it."
      ],
      features: [
        "Plays FLAC, Opus, Vorbis and more",
        "Smart playlists and fast search",
        "Syncs to classic iPods"
      ],
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      devicesNote: "Swinsian supports classic iPods. Check its FAQ for your exact model.",
      install: [
        "Download Swinsian and add your music folder.",
        "Enable disk use for the iPod, then connect it.",
        "Choose the playlists to sync."
      ],
      links: [
        { label: "Website", url: "https://swinsian.com/", icon: "download" }
      ]
    },

    {
      id: "foo-dop",
      name: "iPod manager for foobar2000",
      maker: "reupen",
      platforms: ["Windows"],
      price: "Free",
      status: "stable",
      version: "0.7.2",
      updated: "2020-02",
      github: "reupen/ipod_manager",
      stars: null,
      license: "LGPL",
      blurb: "An add-on (foo_dop) for foobar2000, the Windows music player, that turns it into a full iPod manager. It converts music as it sends it, and does smart playlists.",
      more: [
        "It hasn’t had a release since 2020, but it still works with click-wheel iPods and foobar2000 1.4 or later. It’s a good match for big lossless libraries: it converts as it sends, and leaves your originals alone."
      ],
      features: [
        "Sync, send and remove tracks from inside foobar2000",
        "Converts during transfer",
        "Smart playlists",
        "Reads and repairs the iPod database"
      ],
      devices: ["ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-classic", "ipod-mini", "ipod-nano-1g", "ipod-nano-2g", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g"],
      partial: [],
      requires: "foobar2000 1.4 or later on Windows",
      install: [
        "Install foobar2000, then add the foo_dop component from its Components page.",
        "Connect the iPod and open Library › iPod.",
        "Set conversion options, then send or sync."
      ],
      links: [
        { label: "Component", url: "https://www.foobar2000.org/components/view/foo_dop", icon: "download" },
        { label: "Wiki", url: "https://wiki.yuo.be/dop:start", icon: "docs" },
        { label: "Source", url: "https://github.com/reupen/ipod_manager", icon: "source" }
      ]
    },

    {
      id: "copytrans-manager",
      name: "CopyTrans Manager",
      maker: "CopyTrans",
      platforms: ["Windows"],
      price: "Free",
      status: "stable",
      version: null,
      updated: null,
      github: null,
      stars: null,
      license: "Proprietary",
      blurb: "A lightweight Windows app for dragging music onto an iPod and editing playlists, without opening iTunes.",
      more: [
        "It doesn’t need iTunes running, but it does need Apple’s device drivers, which an iTunes install leaves behind."
      ],
      features: [
        "Drag and drop music and playlists",
        "Edit tags and artwork on the iPod",
        "Runs without iTunes open"
      ],
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      devicesNote: "Supports classic iPods and nanos. Check CopyTrans’s list for your model.",
      requires: "Apple device drivers (installed with iTunes)",
      install: [
        "Install iTunes once for its drivers, or confirm they’re present.",
        "Install CopyTrans Manager and connect the iPod.",
        "Drag music in, then click Update."
      ],
      links: [
        { label: "Download", url: "https://www.copytrans.net/copytransmanager/", icon: "download" }
      ]
    },

    {
      id: "musicbee",
      name: "MusicBee",
      maker: "MusicBee",
      platforms: ["Windows"],
      price: "Free",
      status: "stable",
      version: null,
      updated: null,
      github: null,
      stars: null,
      license: "Freeware",
      blurb: "A full-featured Windows music manager that can sync playlists and your library to an iPod.",
      more: [
        "MusicBee is a strong pick if you already manage a big tagged library on Windows and want the iPod to follow it."
      ],
      features: [
        "Library, tagging and playlist management",
        "Device sync, including iPods",
        "Auto-tagging and artwork lookup"
      ],
      devices: [],
      partial: [],
      devicesNote: "Syncs older iPods. Check MusicBee’s forum for your exact model.",
      install: [
        "Install MusicBee and import your library.",
        "Connect the iPod and choose it under Devices.",
        "Pick what to sync."
      ],
      links: [
        { label: "Download", url: "https://getmusicbee.com/", icon: "download" }
      ]
    },

    {
      id: "rhythmbox",
      name: "Rhythmbox",
      maker: "GNOME",
      platforms: ["Linux"],
      price: "Free, open source",
      status: "stable",
      version: null,
      updated: null,
      github: null,
      stars: null,
      license: "GPL-2.0",
      blurb: "The music player that comes with many Linux desktops. Plug in an iPod and it shows up in the sidebar, ready for you to drag music across.",
      more: [
        "It doesn’t work with the nano 6th and 7th generation: those two need their music list signed in a way Rhythmbox can’t do, so they won’t sync. For every older iPod, it’s the simplest option on Linux."
      ],
      features: [
        "iPod shows up as a device in the sidebar",
        "Drag tracks and playlists across",
        "Comes with most GNOME desktops"
      ],
      devices: ["ipod-1g2g", "ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-classic", "ipod-mini", "ipod-nano-1g", "ipod-nano-2g", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g"],
      partial: [],
      install: [
        "Install Rhythmbox from your distribution, with its iPod plugin.",
        "Connect the iPod. It appears under Devices.",
        "Drag music onto it."
      ],
      links: [
        { label: "Project page", url: "https://gitlab.gnome.org/GNOME/rhythmbox", icon: "info" }
      ]
    },

    {
      id: "cratedigger",
      name: "CrateDigger",
      maker: "mrbarkan",
      platforms: ["macOS"],
      price: "Free, open source",
      status: "stable",
      version: "2.3.4",
      updated: null,
      github: "mrbarkan/cratedigger",
      stars: 3,
      license: "MIT",
      blurb: "A music-library workbench for the Mac, for people who keep their music as files. It rips, tags, converts and organizes, then sends the music to iPods running Rockbox or PodBox.",
      more: [
        "It looks like a hardware console, with an OLED display, VU meters and faders. Collections are saved as plain JSON crates, and new music lands in a Prep Crate for tagging before it joins the library.",
        "Each iPod gets a profile in Preferences \u203a Devices. A Rockbox iPod gets `cover.jpg` files with embedded art stripped. From 2.3.4 it recognizes PodBox iPods, shows their model and build, sends artist pictures, and cleans out the hidden `._` files macOS leaves behind, which PodBox would otherwise read as broken tracks."
      ],
      features: [
        "Per-device profiles for Rockbox and PodBox iPods",
        "Artist pictures for PodBox, without overwriting yours",
        "Removes macOS `._` files from the iPod",
        "Tag editing, artwork fixes and cover lookup",
        "Batch conversion with FFmpeg (beta)",
        "Splits vinyl side rips into tracks",
        "CD ripping, Subsonic and Navidrome streaming, Last.fm"
      ],
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      devicesNote: "Sends to iPods running Rockbox or PodBox, plus USB players and SD cards. It doesn\u2019t sync to Apple\u2019s firmware.",
      requires: "macOS 13 Ventura or later. The download is built for Apple Silicon.",
      install: [
        "Download the latest `.dmg` from the Releases page and drag CrateDigger to Applications.",
        "Optional: run `brew install yt-dlp` to play YouTube links as radio.",
        "Add your music folders, then set up your iPod in Preferences \u203a Devices.",
        "On a PodBox iPod, run Update Database and Update Art Cache after a transfer, as CrateDigger\u2019s summary reminds you."
      ],
      files: [
        { label: "macOS 13+, Apple Silicon", file: "CrateDigger .dmg" }
      ],
      links: [
        { label: "Download", url: "https://github.com/mrbarkan/cratedigger/releases/latest", icon: "download" },
        { label: "All releases and betas", url: "https://github.com/mrbarkan/cratedigger/releases", icon: "release" },
        { label: "Source", url: "https://github.com/mrbarkan/cratedigger", icon: "source" }
      ]
    },

    {
      id: "handbrake-ipod",
      name: "HandBrake 1.1.2 (with the iPod preset)",
      maker: "The HandBrake Team",
      platforms: ["macOS", "Windows", "Linux"],
      price: "Free, open source",
      status: "archived",
      version: "1.1.2",
      updated: "2018-09-07",
      github: null,
      stars: null,
      license: "GPL-2.0",
      suggestedBy: "u/Lord_Voltan",
      blurb: "The last HandBrake with a ready-made iPod preset, for turning your videos into files a click-wheel iPod will play. Current HandBrake no longer has one.",
      more: [
        "HandBrake 1.2 dropped the Legacy presets, iPod among them, and 1.4 dropped the Apple 240p30 preset that replaced it. Version 1.1.2 still has Legacy › iPod, which makes 320×240 video for the 5th gen and later.",
        "For full-screen video on a TV out, you can also make a custom preset in any HandBrake version: MP4, H.264 Baseline profile, level 3.0, at most 640×480 and 2.5 Mbps, with AAC stereo audio. That matches what Apple lists for the iPod Classic."
      ],
      features: [
        "Legacy › iPod preset built in",
        "Converts almost any video file",
        "Official build from HandBrake’s own release archive"
      ],
      devices: ["ipod-video", "ipod-classic", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g"],
      partial: [],
      install: [
        "Download HandBrake 1.1.2 for your computer from HandBrake’s release archive.",
        "Open a video and pick Presets › Legacy › iPod.",
        "Start the encode, then add the file to your iPod with Finder, iTunes or another app here."
      ],
      links: [
        { label: "HandBrake 1.1.2 downloads", url: "https://github.com/HandBrake/HandBrake/releases/tag/1.1.2", icon: "download" },
        { label: "What replaced the old presets", url: "https://handbrake.fr/docs/en/1.0.0/technical/official-presets.html", icon: "docs" },
        { label: "Apple’s iPod Classic video specs", url: "https://support.apple.com/kb/SP572", icon: "info" }
      ]
    },

    {
      id: "clickwheel-games",
      name: "Click Wheel Games Preservation Project",
      maker: "Olsro",
      platforms: ["macOS", "Windows", "Linux"],
      price: "Free",
      status: "stable",
      version: null,
      updated: null,
      github: "Olsro/ipodclickwheelgamespreservationproject",
      stars: 1000,
      license: "MIT (project files)",
      suggestedBy: "u/Lord_Voltan",
      blurb: "Every one of the 54 click-wheel games Apple sold for the iPod, saved and playable again, with a ready-made virtual machine that syncs them to your iPod.",
      more: [
        "Apple pulled the games from the iTunes Store in 2011, and they only sync from the iTunes account that bought them. The project collected every game and ships an offline Windows 10 virtual machine with the iTunes needed to sync them, so it runs on a Mac (with UTM), on Linux (with QEMU) or on Windows (with VMware).",
        "It needs no custom firmware. The iPod must be formatted for Windows (FAT32), since the virtual machine can\u2019t sync a Mac-formatted iPod; the guide explains how to switch and back."
      ],
      features: [
        "All 54 games, from Tetris to Real Soccer 2009",
        "Offline Windows virtual machine with iTunes set up",
        "Guides for macOS, Windows and Linux",
        "No custom firmware needed"
      ],
      devices: ["ipod-video", "ipod-classic", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g"],
      partial: [],
      install: [
        "Read the project\u2019s guide on its GitHub page.",
        "Start the virtual machine and pass the iPod through to it over USB.",
        "Sync the games from iTunes inside it, a few at a time, following the project\u2019s guide."
      ],
      links: [
        { label: "Project page", url: "https://github.com/Olsro/ipodclickwheelgamespreservationproject", icon: "info" },
        { label: "Video: the project (That Nostalgic Nerd)", url: "https://www.youtube.com/watch?v=OM7mdKy3opo", icon: "info" },
        { label: "Video: install on a Mac (iPod for EvEr)", url: "https://www.youtube.com/watch?v=iTb1Fb6UTqI", icon: "install" }
      ]
    }
  ],

  /*
   * HARDWARE MODS: parts you fit inside the iPod.
   *   kind      "Storage" | "Battery" | "Wireless" | "Plug-in" | "Port" | "Feel"
   *   skill     short text on how hard it is
   *   devices   iPods it fits
   *   partial   iPods it fits with a catch; `partialLabel` names the catch
   *             (default "With a converter")
   *   firmware  notes on how the mod interacts with firmware
   */
  mods: [
    {
      id: "flash-storage",
      name: "Flash storage adapters",
      maker: "iFlash, generic adapters",
      suggestedBy: "u/GarlicNo3695",
      kind: "Storage",
      skill: "No soldering",
      devices: ["ipod-video", "ipod-classic"],
      partial: ["ipod-4g", "ipod-photo"],
      blurb: "Swap the spinning hard drive for SD cards, a CompactFlash card or an SSD. The iPod gets lighter, quieter, tougher and longer-lived, and there\u2019s room left for a bigger battery.",
      more: [
        "iFlash, designed by Tarkan Akdam, is the best-known option: boards that plug in where the hard drive was. Solo takes one SD card, Dual takes two, Quad takes four microSD cards, and SATA takes an SSD. The 4th gen and Photo need a separate converter.",
        "It isn\u2019t the only way. Cheap generic ZIF-to-CompactFlash adapters, often stacked with an SD-to-CF adapter, do the same job for less; iFixit has a guide for the Video, and one for the 4th gen and Photo with a CF-to-microSD adapter. They\u2019re less consistent than iFlash: not every SD-to-CF adapter works, a stacked pair can be too thick for a thin case, and people report mixed luck with 64 and 128 GB cards. Some mod shops, such as Elite Obsolete Electronics, also sell flash kits and fit them for you.",
        "The Classic 6th gen (80 GB, 120 GB and the thick 160 GB) only sees 128 GB on Apple\u2019s firmware, whatever you fit. The Video and the Classic 7th gen (the late 2009 160 GB) have no such limit."
      ],
      firmware: [
        "Rockpod and SKVM PodBox detect flash storage and use a lighter sleep strategy for it.",
        "On Rockbox-family firmware, check Settings \u203a System \u203a Disk after the swap."
      ],
      links: [
        { label: "iFlash compatibility", url: "https://www.iflash.xyz/store/iflash-compatibility/", icon: "docs" },
        { label: "iFlash store", url: "https://www.iflash.xyz/", icon: "info" },
        { label: "iFixit: CF or SD in a Video", url: "https://www.ifixit.com/Guide/iPod+5th+Generation+(Video)+Hard+Drive+Replacement+with+a+CF+or+SDHC-SDXC+Memory+Card/7492", icon: "docs" },
        { label: "iFixit: microSD in a 4th gen or Photo", url: "https://www.ifixit.com/Guide/iPod+4th+generation+or+Photo+hard+drive+replacement+by+micro+SD+card/148097", icon: "docs" }
      ]
    },
    {
      id: "mini-compactflash",
      name: "CompactFlash for the iPod mini",
      maker: "Any CF card",
      kind: "Storage",
      skill: "No soldering",
      devices: ["ipod-mini"],
      partial: [],
      blurb: "The mini\u2019s tiny hard drive is a CompactFlash device, so a CF card, or a CF adapter holding an SD card, drops straight into its place.",
      more: [
        "It\u2019s the oldest iPod mod there is, and still one of the easiest. Restore the iPod after the swap so it formats the new card."
      ],
      firmware: [
        "Rockbox runs on both mini generations and works with flash cards."
      ],
      links: [
        { label: "iFixit: iPod mini", url: "https://www.ifixit.com/Device/iPod_Mini", icon: "docs" }
      ]
    },
    {
      id: "bigger-battery",
      name: "Bigger battery",
      maker: "Various",
      kind: "Battery",
      skill: "No soldering",
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      blurb: "Once the hard drive is gone there\u2019s room for a larger cell. The battery plugs in, so the hard part is opening the Classic\u2019s metal case without bending it.",
      more: [
        "Be wary of capacity claims. One mod seller measured cells sold as 3000 mAh at closer to 1950 mAh. Buy from a seller who states tested capacity, and check that the cell fits your back plate: thin and thick backs take different sizes."
      ],
      firmware: [
        "On Rockbox-family firmware, set the new capacity in Settings \u203a System \u203a Battery so the gauge and the time remaining read correctly."
      ],
      links: [
        { label: "iFixit: iPod Classic", url: "https://www.ifixit.com/Device/iPod_Classic", icon: "docs" }
      ]
    },
    {
      id: "bluetooth",
      name: "Internal Bluetooth",
      maker: "EOE Works, Boxy Pixel, Moonlit Market, Parts Plus Pods",
      suggestedBy: "u/GarlicNo3695",
      kind: "Wireless",
      skill: "Kits with and without soldering",
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      blurb: "A small transmitter board inside the case sends the iPod\u2019s audio to wireless headphones and speakers.",
      more: [
        "EOE Works sells a solder-free Bluetooth 5.0 kit for the Video and Classic. Boxy Pixel\u2019s board pairs Bluetooth 5.0 with a USB-C charging port, and Moonlit Market\u2019s kit adds both while keeping the headphone jack and the 30-pin port. Parts Plus Pods, in Australia, sells a replacement back with the Bluetooth board and a 3000 mAh battery built in; it fits the 5th gen, and the 6th and 7th gen once the metal shield behind the screen comes out. It turns the hold switch into the Bluetooth power switch.",
        "The iPod doesn\u2019t know the transmitter is there: it takes the analog audio, so pairing is done with a button on the board, not from a menu."
      ],
      firmware: [
        "Rockpod 5.5 includes fixes for Bluetooth transmitters and car head units."
      ],
      links: [
        { label: "EOE Works kit", url: "https://eoe.works/products/solder-less-internal-bluetooth-5-0-kit-for-apple-ipod-video-5th-5-5-classic-6th-7th", icon: "info" },
        { label: "Boxy Pixel board", url: "https://www.boxypixel.com/products/ipod-mkii-electronics-pcb", icon: "info" },
        { label: "Parts Plus Pods back", url: "https://partspluspods.com.au/product/bluetooth-upgrade-kit-for-apple-ipod-classic-5th-gen/", icon: "info" }
      ]
    },
    {
      id: "bluetooth-adapters",
      name: "Plug-in Bluetooth adapters",
      maker: "WyMod Labs, Kokkia",
      kind: "Plug-in",
      skill: "Plugs into the dock port",
      suggestedBy: "u/GarlicNo3695",
      devices: ["ipod-classic", "ipod-nano-2g", "ipod-nano-3g", "ipod-nano-4g", "ipod-nano-5g", "ipod-nano-6g"],
      partial: ["ipod-3g", "ipod-4g", "ipod-photo", "ipod-video", "ipod-mini", "ipod-nano-1g"],
      partialLabel: "Under Rockbox only (WyMod)",
      blurb: "A small transmitter that plugs into the 30-pin dock port and sends the iPod\u2019s audio to Bluetooth headphones or speakers. Nothing to open, and it moves between iPods.",
      more: [
        "WyMod\u2019s AeroStream V2, sold by Elite Obsolete Electronics, runs off the iPod\u2019s own battery and adds a USB-C charging port. Its makers list the Classic and the nano 2nd to 6th gen as working on Apple\u2019s firmware; older iPods and the mini and nano 1st gen only work with it under Rockbox.",
        "Kokkia\u2019s i10s and i10 Pro are older dock-port transmitters, still sold new; the i10 Pro adds aptX. Expect the iPod\u2019s battery to run down faster with any of these attached."
      ],
      firmware: [
        "On the 3rd and 4th gen, the Photo, the Video, the mini and the nano 1st gen, WyMod says its adapter only works under Rockbox-family firmware."
      ],
      links: [
        { label: "WyMod FAQ and compatibility", url: "https://eoe.works/pages/wymod-faq", icon: "docs" },
        { label: "Kokkia adapters at EOE", url: "https://eoe.works/collections/bluetooth-transmitters-for-apple-ipod", icon: "info" }
      ]
    },
    {
      id: "usb-c",
      name: "USB-C port",
      maker: "Boxy Pixel, Moonlit Market",
      kind: "Port",
      skill: "Soldering or case work on most kits",
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      blurb: "Adds a USB-C socket so the iPod charges from the same cable as everything else you own.",
      more: [
        "Check what the port does before you buy. Boxy Pixel\u2019s board is charge-only, so you still sync through the 30-pin port. Moonlit Market\u2019s kit keeps the 30-pin port and the headphone jack alongside USB-C.",
        "Space is tight. One builder found that a USB-C and Bluetooth board won\u2019t fit beside an iFlash SATA board without a custom case."
      ],
      firmware: [
        "A charge-only port changes nothing for firmware. Installing and updating still happen over the 30-pin port."
      ],
      links: [
        { label: "Boxy Pixel board", url: "https://www.boxypixel.com/products/ipod-mkii-electronics-pcb", icon: "info" }
      ]
    },
    {
      id: "haptic-click",
      name: "Haptic click",
      maker: "Various",
      kind: "Feel",
      skill: "Soldering",
      devices: ["ipod-video", "ipod-classic"],
      partial: [],
      blurb: "Replaces the little speaker that makes the click-wheel tick with a haptic motor, so you feel each click instead of hearing it.",
      more: [
        "It\u2019s sold in kits and in pre-modded iPods, often under the name Taptic mod. We haven\u2019t found independent testing of these kits, so treat sellers\u2019 claims with care."
      ],
      firmware: [],
      links: []
    }
  ],

  /* Projects that cannot be installed yet. Move one into `firmwares` when it ships. */
  watchlist: [
    {
      id: "skiffle",
      name: "Skiffle",
      maker: "BlackAndBlue95",
      url: "https://skiffleos.github.io/",
      blurb: "A new system for the 6th and 7th gen iPod Classic (not the thick 160 GB one), written from scratch. It takes its colors from your album covers and plays FLAC, Opus, videos, podcasts and audiobooks. The site says “Soon”.",
      more: "Also planned: crossfade, a five-band equalizer, lyrics, eBooks and a yearly look back at your music. Its maker says the installer will keep your old boot loader so you can go back, and that Rockbox users keep their music and playlists but not themes or plugins. There is no download yet."
    },
    {
      id: "sprout-pi",
      kind: "mod",
      name: "Sprout Pi",
      maker: "Sprout Pi",
      url: "https://www.techspot.com/news/114210-new-mod-brings-apple-classic-ipods-2026-bluetooth.html",
      blurb: "A small add-on board (built on the RP2350 chip) that adds Bluetooth, Wi-Fi, USB-C and Spotify to older iPods.",
      more: "Press coverage describes a reversible mod with no soldering. There is no release yet, only a sign-up for updates."
    }
  ]
};
