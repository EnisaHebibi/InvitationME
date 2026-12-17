/* ==========================================================================
   CONFIGURATION — everything you may want to change lives in this file.
   ========================================================================== */

/* --------------------------------------------------------------------------
   OPENING MODE  ←  THE ONLY SETTING YOU NEED TO CHANGE TO SWITCH MODES
     "css"   → animated CSS envelope (default, works out of the box)
     "video" → plays your own video  assets/videos/opening.mp4
               (if the file is missing, the CSS animation is used instead)
   -------------------------------------------------------------------------- */
const OPENING_MODE = "video";

const CONFIG = {
  openingMode: OPENING_MODE,

  /* ---- media (replace the files, or point to new paths) ---- */
  openingVideo: "assets/videos/opening.mp4",
  openingPoster: "assets/images/poster.jpg", // optional: image shown while the video loads (e.g. its first frame, assets/images/poster.jpg)
  videoHint: { x: "50%", y: "47%" }, // optional pulsing ring over the pearl in YOUR video, e.g. { x: "12%", y: "55%" }  (null = no ring)
  openingVideoMuted: true, // true = video silent (recommended, music keeps playing). false = use the video's own sound
  backgroundMusic: "assets/audio/wedding-music.mp3",
  musicEnabled: true, // false = no music button at all
  musicVolume: 0.4, // 0 – 1
  musicStart: 3, // seconds to skip at the start of the music

  images: {
    // replaceable backgrounds (missing file = CSS fallback)
    silk: "assets/images/silk-background.jpg",
    envelope: "assets/images/envelope-background.jpg",
  },

  /* ---- date & countdown ---- */
  eventDate: "2026-12-28", // YYYY-MM-DD
  countdownTime: "13:00", // HH:MM, local time in the timezone below
  timezone: "Europe/Skopje",

  /* ---- Google Maps (opens in a new tab) ---- */
  mapsUrl:
    "https://www.google.com/maps?sca_esv=7b46a211f58d5b14&rlz=1C1PRFI_enCH1035CH1035&output=search&q=new+mivera&source=lnms&fbs=ACAhTvwWE6op7fCBw0OBY1GVb_n-Gy2f71kFZDyvTSJSc6MBwjk_8yyAbqm-IuaS9KDyFZnbCAndRsa_4Sl01E5Uv_AeJl3t032eDR7LCkjR3wY1m64uGnb1mKgQz_4Ix3PEBymPSpH9fWHCLnxFKWDLzgGxNUtc6Gg2H-2jK3kKirG9MGw5OKmoK8HSbs1Nves1pTMHSg80AcgwE3n7cfpJFFGYsixfZBiEq6Wxj7Yhi6AmeTJasR0&entry=mc&ved=1t:200715&ictx=111",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2973.7354747451295!2d20.892210676081042!3d41.812458571249074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1351582cbd4c47e5%3A0x5638e414a76c743d!2sNew%20Mivera!5e0!3m2!1sen!2smk!4v1797213590660!5m2!1sen!2smk",

  /* ---- schedule (page 5). icon: car | glass | rings | heart ---- */
  schedule: [
    { time: "13:00", icon: "car", text: "Marrja e nuses në Negotinë" },
    {
      time: "19:00",
      icon: "restaurant",
      text: "Pritja e mysafireve në restorant(vetëm gra)",
    },
    { time: "20:30", icon: "rings", text: "Hyrja e çiftit në restorant" },
  ],

  /* ---- all invitation text (page by page) ---- */
  text: {
    // Page 2
    intro:
      "Me gëzim të madh ju ftojmë të bëheni pjesë e ditës sonë më të veçantë.\n Prania juaj do ta bëjë këtë çast edhe më të paharrueshëm.",
    name1: "Mumin",
    joiner: "dhe",
    name2: "Enisa",
    tagline: "Të bashkuar nga dashuria, nisim një rrugëtim të ri së bashku.",
    dateShort: "28 Dhjetor 2026",

    // Page 3
    countdownTitle: "Numërimi mbrapsht deri në ditën e madhe",
    lblDays: "Ditë",
    lblHours: "Orë",
    lblMinutes: "Minuta",
    lblSeconds: "Sekonda",

    // Page 4
    detailsIntro:
      "Me kënaqësi ndajmë me ju detajet e ditës sonë të veçantë:\n datën, orën dhe vendin ku do të festojmë së bashku.",
    detailsTitle: "DETAJET E EVENTIT",
    weekday: "E Hënë",
    dateLong: "28 Dhjetor 2026",
    time: "19:00",
    venueLabel: "VENDI I CEREMONISË",
    venueName: "New Mivera",
    venueAddress: "Debresh, Maqedonia e Veriut",
    directionsLabel: "UDHËZIME",
    mapsLinkText: "Hapni në Google Maps",

    // Page 5
    scheduleTitle: "PROGRAMI I DITËS",

    // Page 6
    closing: "Me dashuri,",
    finalNames: "Familja Rexhepi \n&\nFamilja Hebibi",
    finalMessage:
      "Mezi presim t'ju shohim në ditën tonë të veçantë.\n\nJu lutemi që të konfirmoni ardhjen tuaj.",
    finalDate: "E hënë, 28 dhjetor 2026",
  },

  /* ---- monogram on the envelope (page 1) ---- */
  initials: ["M", "E"],
};
