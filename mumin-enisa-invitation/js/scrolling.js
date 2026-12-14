/* Scrolling — scroll reveals (IntersectionObserver) + animated scroll indicator.
   Scrolling is the browser's own: smooth, natural, never locked. */
const Scrolling = (() => {
  let cue, sections, started = false;

  function startReveals() {
    if (started) return; started = true;
    // stagger children inside each page
    document.querySelectorAll(".page").forEach(sec => {
      sec.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", Math.min(i, 8) * 140 + "ms"));
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    updateCue();
  }

  // Show the indicator near the top of pages 2–5, hide it once the guest scrolls on.
  function updateCue() {
    if (!document.body.classList.contains("opened")) return;
    const y = window.scrollY, vh = window.innerHeight;
    let idx = 0;
    sections.forEach((s, i) => { if (y >= s.offsetTop - vh * 0.5) idx = i; });
    const progress = (y - sections[idx].offsetTop) / vh;
    const show = idx < sections.length - 1 && progress < 0.08 && !(idx === 0 && y > vh * 0.3);
    cue.classList.toggle("show", show);
  }

  function init() {
    cue = document.getElementById("scrollCue");
    sections = [...document.querySelectorAll(".page")];
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(() => { updateCue(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener("resize", updateCue);
    cue.addEventListener("click", () => {
      const y = window.scrollY + window.innerHeight * 0.8;
      const next = sections.find(s => s.offsetTop > window.scrollY + 40);
      window.scrollTo({ top: next ? next.offsetTop : y, behavior: "smooth" });
    });
    // Keyboard: arrows / space / page keys already scroll natively (and smoothly via CSS).
  }
  return { init, startReveals, updateCue };
})();
