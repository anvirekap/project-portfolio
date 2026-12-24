(() => {
  const bar = document.createElement("div");
  bar.className = "reading-progress"; bar.setAttribute("aria-hidden", "true"); document.body.prepend(bar);
  const projectRoot = document.querySelector("#projects");
  const status = document.createElement("p"); status.className = "filter-status"; status.setAttribute("role", "status"); projectRoot.before(status);
  const updateStatus = () => { const n = projectRoot.children.length; status.textContent = document.documentElement.lang === "fr" ? `${n} projets affichés` : `${n} projects shown`; };
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => requestAnimationFrame(updateStatus)));
  document.querySelector("#language").addEventListener("click", () => requestAnimationFrame(updateStatus)); updateStatus();
  const navLinks = [...document.querySelectorAll('nav a[href="#work"], nav a[href="#about"]')];
  const updateScroll = () => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0})`;
    const active = [...navLinks].reverse().find(link => document.querySelector(link.getAttribute("href")).getBoundingClientRect().top <= 160);
    navLinks.forEach(link => active === link ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current"));
  };
  let ticking = false;
  const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { updateScroll(); ticking = false; }); } };
  window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); updateScroll();
})();
// Realign project deep links after layout settles, unless the visitor intervenes.
(() => {
  const hash = location.hash;
  if (!hash) return;
  let userMoved = false;
  const events = ["wheel", "touchstart", "pointerdown", "keydown"];
  const cancel = () => { userMoved = true; };
  events.forEach(type => window.addEventListener(type, cancel, {passive: true}));
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      events.forEach(type => window.removeEventListener(type, cancel));
      if (userMoved || location.hash !== hash) return;
      let target;
      try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
      if (target && target.classList.contains("project")) target.scrollIntoView({block: "start", behavior: "instant"});
    }, 600);
  }, {once: true});
})();
