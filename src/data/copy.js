// ─────────────────────────────────────────────────────────────────────────
// THE SHOP'S WORDS
//
// David, this file is yours. Everything the shop "says" in its own voice
// lives here, so you can reword it without touching any layout code.
//
// How to edit:
//   1. Open this file on GitHub and press the pencil button (top right).
//   2. Change the text between the quotes. Keep the quotes and the commas.
//   3. Press "Commit changes". The site rebuilds itself in a few minutes.
//
// Text between backticks (`like this`) can run over several lines.
// To leave something out, make it an empty string: ""
// Listings (firmware, apps, mods) are not here. They live in catalog.js.
// ─────────────────────────────────────────────────────────────────────────

export const COPY = {
  // ---------- the home page ----------
  home: {
    // The headline is two parts: plain chunky letters, then one word in script.
    headline: "Pick your",
    headlineScript: "flavor.",
    // One or two short sentences beside the headline.
    intro: "A quitanda is a corner fruit shop. This one's for iPods: tap yours to see what runs on it. It's in beta, and the listings aren't hand-checked yet.",
    // An optional small line above the headline. Empty means it isn't shown.
    kicker: "",

    // The little tag that points at the iPod picker.
    pickerHint: "Start here",
    pickerTitle: "Which iPod is yours?",
    pickerHelp: "Not sure? Check the number on the back",
    pickerAll: "Show every iPod",

    // The spotlight under the iPod picker. Which listing it shows, and what
    // it says about it, is the `special` block at the top of catalog.js.
    special: { stickerTop: "House", stickerMain: "Special", kicker: "House special", picked: "Since", button: "See" },

    // The little screen that lists what came in lately.
    freshTitle: "Fresh in",
    freshThemes: "The themes shelf is open",
    freshAll: "All releases →",

    apps: { title: "Library apps", text: "Put music on it without iTunes. Recently updated:" },
    themes: { title: "Themes", text: "Looks people made, with screenshots.", firstTitle: "Share the first one", firstText: "For Rockbox, its forks or CrateDigger." },
    mods: { title: "Hardware mods", text: "Parts that keep it going." },

    watchTitle: "Still on the tree",
    watchText: "Projects you can't install yet. They move to the shelves once they ship.",

    guidesTitle: "New here? Start with a guide.",

    newsletterTitle: "Fresh arrivals, by email.",
    newsletterText: "Now and then, an email about new firmware, themes and guides. Your name and email are used for this and nothing else. Unsubscribe anytime.",
    newsletterButton: "Subscribe by email",
  },

  // ---------- top of every page ----------
  header: {
    search: "Search the shop",
    signIn: "Sign in",
  },

  // ---------- the sign-in box ----------
  signIn: {
    title: "Sign in to Quitanda",
    text: "Sign in to share themes, suggest listings and say what works on your iPod. You don't need an account to browse or download.",
  },

  // ---------- bottom of every page ----------
  footer: {
    // The line next to the click wheel. "thanks" is set in script.
    madeBy: "Kept by David in Brazil, with a lot of AI help and a drawer full of iPods.",
    thanks: "Obrigado!",
    backToTop: "Menu",
    warning: "Back up your music before you install anything or open your iPod. Everything here is made by independent developers and makers, isn't checked by Quitanda yet, and is used at your own risk.",
    legal: "Not affiliated with Apple Inc. iPod is a trademark of Apple Inc.",
  },

  // ---------- the "page not found" page ----------
  notFound: {
    title: "That shelf is empty.",
    text: "Nothing here. It may have moved when a listing got renamed.",
    button: "Back to the shop",
    screen: ["No page here", "Check the address", "or head back"],
  },

  // ---------- the "see it on your iPod" page ----------
  preview: {
    headline: "See it on",
    headlineScript: "yours.",
    intro: "Pick your iPod, then a firmware. Every picture is a real screen from the maker, never a drawing of one, and the iPods keep their true sizes.",
    pickerTitle: "Which iPod?",
    // The line under the big iPod.
    wheelHint: "Turn the wheel or press ⏮ ⏭ for more screens",
    // Links to this page from the home page and the listings.
    homeLink: "See how they look on it →",
    listingLink: "See it on your iPod",
  },

  // ---------- the compare page, and the "Compare" buttons on listings ----------
  compare: {
    // Same two-part headline as the home page: chunky letters, then script.
    headline: "Side by",
    headlineScript: "side.",
    intro: "Pick up to three firmwares or three apps and see how they stack up. Rows that differ get a mark.",
    // The button on every listing card and listing page.
    button: "Compare",
    // The bar at the bottom of the screen once something is picked.
    trayButton: "Compare them",
    trayOne: "Pick one more to compare",
    // When someone mixes a firmware and an app.
    trayMixed: "Firmware and apps can't be compared, so this starts a new comparison.",
    trayFull: "Three is the most. Take one out first.",
    onlyDifferences: "Only what's different",
    add: "Add one",
    emptyTitle: "Nothing picked yet.",
    emptyText: "Press Compare on any listing, choose below, or start with one of these:",
    // The little tags that point out who wins a row.
    newest: "Newest",
    mostIpods: "Fits the most",
    mostStars: "Most stars",
  },
};
