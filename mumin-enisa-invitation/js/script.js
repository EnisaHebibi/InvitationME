/* script.js — fills in the text from CONFIG and starts every module. */
(function () {
  // 1) Text: every [data-text="key"] gets CONFIG.text[key]
  document.querySelectorAll("[data-text]").forEach((el) => {
    const v = CONFIG.text[el.dataset.text];
    if (v !== undefined) el.textContent = v;
  });

  // 2) Links & images from config
  const maps = document.getElementById("mapsLink");
  if (maps) maps.href = CONFIG.mapsUrl;
  const frame = document.getElementById("mapFrame");
  if (frame) {
    let q = "";
    try {
      q = new URL(CONFIG.mapsUrl).searchParams.get("query") || "";
    } catch (e) {}
    const src =
      CONFIG.mapsEmbed ||
      (q
        ? `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
        : "");
    if (src) frame.src = src;
    else frame.parentElement.hidden = true;
  }
  const root = document.documentElement.style;
  // absolute URLs, so they resolve from the page (not from the css/ folder)
  const abs = (p) => new URL(p, document.baseURI).href;
  root.setProperty("--silk-img", `url("${abs(CONFIG.images.silk)}")`);
  root.setProperty("--paper-img", `url("${abs(CONFIG.images.envelope)}")`);

  // 3) Schedule timeline (page 5)
  const tl = document.getElementById("timeline");
  CONFIG.schedule.forEach((item) => {
    const li = document.createElement("li");
    li.className = "t-item";
    li.innerHTML = `<span class="t-time"></span><span class="t-node"><svg class="ico thin" aria-hidden="true"><use href="#i-${item.icon || "heart"}"/></svg></span><span class="t-text"></span>`;
    li.querySelector(".t-time").textContent = item.time;
    li.querySelector(".t-text").textContent = item.text;
    tl.appendChild(li);
  });

  // 4) Start modules
  Countdown.init();
  Music.init();
  Scrolling.init();
  Opening.init();
  window.history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
})();
