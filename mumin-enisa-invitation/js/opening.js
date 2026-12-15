/* Opening — page 1: the envelope scene and both opening modes.
   The mode is chosen by OPENING_MODE in js/config.js. */
const Opening = (() => {
  const $ = (id) => document.getElementById(id);
  let root, flap, flapPaper, flapSeat, lace, mono, pearl, video;
  let busy = false,
    videoState = "idle"; // idle | ready | failed
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- geometry: the flap's tip sits at the left (where the pearl is) ---------- */
  function layout() {
    const W = root.clientWidth,
      H = root.clientHeight;
    const portrait = W / H < 0.85;
    const T = { x: W * (portrait ? 0.1 : 0.3), y: H * 0.55 }; // tip (pearl)
    const U = { x: W * (portrait ? 0.8 : 0.86), y: -H * 0.03 }; // top lace end
    const L = { x: W * (portrait ? 1.03 : 1.0), y: H * 1.03 }; // bottom lace end
    const poly = [T, U, { x: W + 80, y: -80 }, { x: W + 80, y: H + 80 }, L]
      .map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`)
      .join(",");
    flapPaper.style.clipPath = flapSeat.style.clipPath = `polygon(${poly})`;

    const C = { x: (T.x + W) / 2, y: T.y }; // flap centroid (for "outward")
    lace.setAttribute("viewBox", `0 0 ${W} ${H}`);
    lace.innerHTML = defs() + laceBand(T, U, C, W) + laceBand(T, L, C, W);

    pearl.style.left = T.x + "px";
    pearl.style.top = T.y + "px";
    mono.style.left = T.x + (W - T.x) * (portrait ? 0.56 : 0.45) + "px";
    mono.style.top = T.y + "px";
    mono.style.setProperty(
      "--m",
      Math.min(W * (portrait ? 0.34 : 0.15), H * 0.2).toFixed(0) + "px",
    );
    root.style.setProperty(
      "--persp",
      Math.max(1500, W * 2.4).toFixed(0) + "px",
    );
    root.style.setProperty(
      "--pearl",
      Math.max(40, Math.min(66, Math.min(W, H) * 0.115)).toFixed(0) + "px",
    );
  }

  function defs() {
    return `<defs><pattern id="lp" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx="2.5" cy="2.5" r=".85" fill="#bfb19f"/></pattern></defs>`;
  }

  // One scalloped lace band along edge A→B (straight edge on the flap, scallops pointing outward)
  function laceBand(A, B, C, W) {
    const w = Math.max(20, Math.min(30, W * 0.065)); // band width
    const dx = B.x - A.x,
      dy = B.y - A.y,
      len = Math.hypot(dx, dy);
    const d = { x: dx / len, y: dy / len };
    let n = { x: d.y, y: -d.x };
    const mid = { x: (A.x + B.x) / 2 - C.x, y: (A.y + B.y) / 2 - C.y };
    if (n.x * mid.x + n.y * mid.y < 0) n = { x: -n.x, y: -n.y };
    const cnt = Math.round(len / (w * 0.62)),
      seg = len / cnt,
      r = seg / 2;
    const P = (o, t) => ({
      x: A.x + d.x * t + n.x * o,
      y: A.y + d.y * t + n.y * o,
    });
    const f = (p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    // scallop outline, travelling B'→A' (reverse direction), bulging along n
    const t = { x: -d.x, y: -d.y };
    const sweep = t.x * n.y - t.y * n.x < 0 ? 1 : 0;
    let arcs = "";
    for (let i = cnt - 1; i >= 0; i--)
      arcs += `A${r.toFixed(1)} ${(r * 0.95).toFixed(1)} 0 0 ${sweep} ${f(P(w, i * seg))}`;
    const band = `M${f(P(0, 0))}L${f(P(0, len))}L${f(P(w, len))}${arcs}Z`;
    const dots = (o, per, off, sw, col, op) =>
      `<path d="M${f(P(o, 0))}L${f(P(o, len))}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="0 ${per.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" opacity="${op}"/>`;
    return `<g>
      <path d="${band}" fill="#efe8dc"/>
      <path d="${band}" fill="url(#lp)" opacity=".55"/>
      <path d="${band}" fill="none" stroke="#fffaf1" stroke-width="1.2" opacity=".9"/>
      ${dots(w * 0.42, seg, seg / 2, w * 0.2, "#c9bba8", 0.9)}
      ${dots(w * 0.78, seg, seg / 2, w * 0.13, "#d3c7b4", 0.9)}
      <path d="M${f(P(w * 0.12, 0))}L${f(P(w * 0.12, len))}" stroke="#b9a994" stroke-width=".7" stroke-dasharray="3 3" fill="none" opacity=".8"/>
      <path d="M${f(P(0, 0))}L${f(P(0, len))}" stroke="#e4dacb" stroke-width="1.6" fill="none"/>
    </g>`;
  }

  /* ---------- finishing: fade the whole overlay and reveal page 2 ---------- */
  function finish() {
    if (document.body.classList.contains("opened")) return;
    window.scrollTo(0, 0);
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
    root.classList.add("is-done");
    Scrolling.startReveals();
    setTimeout(
      () => {
        root.hidden = true;
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (e) {}
      },
      reduced ? 300 : 1500,
    );
  }

  /* ---------- MODE 1: CSS envelope ---------- */
  function playCss() {
    if (reduced) {
      root.classList.add("is-opening", "is-revealing");
      return setTimeout(finish, 500);
    }
    setTimeout(() => root.classList.add("is-opening"), 300); // flap swings open
    setTimeout(() => root.classList.add("is-revealing"), 2000); // paper dissolves → silk
    setTimeout(finish, 3900); // fade into page 2
  }

  /* ---------- MODE 2: the guest's own video ---------- */
  // function setupVideo() {
  //   video.muted = CONFIG.openingVideoMuted !== false;
  //   root.classList.add("video-first"); // show the video itself, not the CSS scene
  //   const useCss = () => {
  //     videoState = "failed";
  //     root.classList.remove("video-first");
  //   };
  //   video.addEventListener("loadeddata", () => {
  //     videoState = "ready";
  //   });
  //   video.addEventListener("error", useCss); // missing/unplayable → CSS envelope
  //   setTimeout(() => {
  //     if (videoState === "idle" && !busy) useCss();
  //   }, 25000);
  //   video.addEventListener("ended", finish);
  //   video.addEventListener("click", () => (busy ? finish() : start())); // tap starts; tap again skips
  //   if (CONFIG.openingPoster)
  //     video.poster = new URL(CONFIG.openingPoster, document.baseURI).href;
  //   video.src = CONFIG.openingVideo + "#t=0.001"; // makes mobile browsers paint the first frame
  //   video.load();
  //   const hint = $("videoHint");
  //   if (CONFIG.videoHint) {
  //     hint.style.left = CONFIG.videoHint.x;
  //     hint.style.top = CONFIG.videoHint.y;
  //     hint.hidden = false;
  //   }
  //   root.tabIndex = 0;
  //   root.setAttribute("role", "button");
  //   root.setAttribute("aria-label", "Open the invitation");
  //   root.addEventListener("keydown", (e) => {
  //     if ((e.key === "Enter" || e.key === " ") && !busy) {
  //       e.preventDefault();
  //       start();
  //     }
  //   });
  // }

  // function playVideo() {
  //   if (videoState === "failed") return playCss();
  //   root.classList.add("is-video");
  //   video.currentTime = 0;
  //   const p = video.play();
  //   const fallback = () => {
  //     root.classList.remove("is-video", "video-first");
  //     playCss();
  //   };
  //   if (p && p.catch) p.catch(fallback);
  //   // watchdog: if nothing is playing after 4 s, use the CSS animation instead
  //   setTimeout(() => {
  //     if (
  //       !document.body.classList.contains("opened") &&
  //       video.currentTime === 0 &&
  //       !root.classList.contains("is-opening")
  //     ) {
  //       try {
  //         video.pause();
  //       } catch (e) {}
  //       fallback();
  //     }
  //   }, 4000);
  // }

  // function start() {
  //   if (busy) return;
  //   busy = true;
  //   pearl.classList.add("pressed");
  //   Music.start(); // allowed: direct user gesture
  //   CONFIG.openingMode === "video" ? playVideo() : playCss();
  // }

  function setupVideo() {
    video.muted = CONFIG.openingVideoMuted !== false;
    root.classList.add("video-first");
    const loader = $("loader"),
      pct = $("loaderPct");
    const show = (n) => {
      pct.textContent = Math.min(100, Math.round(n)) + "%";
    };
    const hint = $("videoHint");
    if (CONFIG.videoHint) {
      hint.style.left = CONFIG.videoHint.x;
      hint.style.top = CONFIG.videoHint.y;
      hint.hidden = false;
    }

    video.addEventListener("ended", finish);
    video.addEventListener("click", () => (busy ? finish() : start()));
    video.addEventListener("loadeddata", () => {
      videoState = "ready";
      show(100);
      setTimeout(() => loader.classList.add("done"), 350);
    });
    video.addEventListener("error", () => {
      videoState = "failed";
      loader.classList.add("done");
      finish();
    });

    fetch(CONFIG.openingVideo)
      .then(async (res) => {
        if (!res.ok) throw new Error("video " + res.status);
        const total = +res.headers.get("Content-Length") || 0;
        const reader = res.body.getReader(),
          chunks = [];
        let got = 0,
          fake = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
          if (total) show(Math.min(99, (got / total) * 100));
          else {
            fake += (95 - fake) * 0.08;
            show(fake);
          }
        }
        video.src = URL.createObjectURL(
          new Blob(chunks, { type: "video/mp4" }),
        );
        video.load();
      })
      .catch(() => {
        videoState = "failed";
        loader.classList.add("done");
        finish();
      });

    root.tabIndex = 0;
    root.setAttribute("role", "button");
    root.setAttribute("aria-label", "Open the invitation");
    root.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !busy) {
        e.preventDefault();
        start();
      }
    });
  }

  function playVideo() {
    root.classList.add("is-video");
    video.currentTime = 0;
    const p = video.play();
    if (p && p.catch) p.catch(finish);
  }

  function start() {
    if (busy) return;
    if (CONFIG.openingMode === "video" && videoState !== "ready") return;
    busy = true;
    pearl.classList.add("pressed");
    Music.start();
    CONFIG.openingMode === "video" ? playVideo() : playCss();
  }

  function init() {
    root = $("opening");
    flap = $("flap");
    flapPaper = $("flapPaper");
    flapSeat = $("flapSeat");
    lace = $("lace");
    mono = $("monogram");
    pearl = $("pearl");
    video = $("openVideo");
    mono.querySelector(".mono-m").textContent = CONFIG.initials[0];
    mono.querySelector(".mono-e").textContent = CONFIG.initials[1];
    mono.setAttribute("aria-label", CONFIG.initials.join(" "));
    root.dataset.mode = CONFIG.openingMode;

    layout();
    let rt;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (!busy) layout();
      }, 120);
    });

    pearl.addEventListener("click", (e) => {
      e.stopPropagation();
      start();
    });
    if (CONFIG.openingMode === "video") {
      setupVideo();
      root.addEventListener("click", (e) => {
        if (e.target !== video) start();
      });
    }
  }
  return { init };
})();
