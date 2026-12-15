/* Music — optional background music. Starts only after the guest taps the pearl,
   keeps playing while scrolling, and the site works normally if the file is missing. */
const Music = (() => {
  let audio,
    btn,
    usable = false;

  function sync() {
    if (!btn) return;
    const playing = audio && !audio.paused;
    btn.classList.toggle("is-off", !playing);
    btn.setAttribute("aria-pressed", String(!!playing));
    btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  function init() {
    btn = document.getElementById("musicBtn");
    if (!CONFIG.musicEnabled || !CONFIG.backgroundMusic) return;
    audio = new Audio();
    audio.loop = false; // we loop manually so it restarts at musicStart, not 0
    // audio.addEventListener(
    //   "loadedmetadata",
    //   () => {
    //     audio.currentTime = CONFIG.musicStart || 0;
    //   },
    //   { once: true },
    // );
    let seeked = false;
    audio.addEventListener("playing", () => {
      const s = CONFIG.musicStart || 0;
      if (!seeked && s && audio.currentTime < s - 0.5) audio.currentTime = s;
      seeked = true;
    });
    audio.addEventListener("ended", () => {
      audio.currentTime = CONFIG.musicStart || 0;
      audio.play().catch(() => {});
    });
    audio.preload = "auto";
    audio.volume = CONFIG.musicVolume;
    audio.addEventListener("canplay", () => {
      usable = true;
    });
    audio.addEventListener("error", () => {
      usable = false;
      if (btn) btn.hidden = true;
    });
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.src = CONFIG.backgroundMusic;
    let wasPlaying = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        wasPlaying = !audio.paused;
        audio.pause();
      } else if (wasPlaying) {
        audio.play().catch(() => {});
      }
    });
    window.addEventListener("pagehide", () => audio.pause());
    btn.addEventListener("click", () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
  }

  // Called from the guest's tap (a user gesture, so browsers allow playback).
  function start() {
    try {
      if (!audio.currentTime) audio.currentTime = CONFIG.musicStart || 0;
    } catch (e) {}
    if (!audio || audio.error) return;
    audio
      .play()
      .then(() => {
        btn.hidden = false;
        sync();
      })
      .catch(() => {});
    // reveal the button as soon as the file proves valid
    audio.addEventListener(
      "canplay",
      () => {
        if (!audio.error) btn.hidden = false;
        sync();
      },
      { once: true },
    );
  }
  return { init, start };
})();
