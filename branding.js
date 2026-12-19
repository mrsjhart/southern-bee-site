/* Branding Work: opens a barn's case study pages in a viewer.
   Images live in assets/branding/<slug>-1.webp to -6.webp. */
(function () {
  const PAGES = ["Cover", "Logo", "Colors", "Stationery", "Website", "Apparel"];
  const CASES = [
    { slug: "copper-spur", name: "Copper Spur Ranch", style: "Western boutique" },
    { slug: "brass-bridle", name: "Brass & Bridle", style: "Classic full care" },
    { slug: "tidewater", name: "Tidewater Farm", style: "Coastal and breezy" },
    { slug: "willow-creek", name: "Willow Creek Stables", style: "Soft and natural" },
    { slug: "blackpine", name: "Blackpine Equestrian", style: "Bold and modern" },
  ];
  const dlg = document.getElementById("case-viewer");
  if (!dlg || typeof dlg.showModal !== "function") return; // old browsers: cards just do nothing harmful
  const pagesEl = document.getElementById("case-pages");
  let current = -1;

  function render(i) {
    const c = CASES[i];
    current = i;
    document.getElementById("case-title").textContent = c.name;
    document.getElementById("case-tag").textContent = c.style;
    pagesEl.innerHTML = PAGES.map((label, n) =>
      `<figure class="case-page">
        <img src="assets/branding/${c.slug}-${n + 1}.webp" alt="${c.name.replace(/&/g, "&amp;")} brand ${label.toLowerCase()} page" width="2400" height="1350"${n ? ' loading="lazy"' : ""}>
        <figcaption>${String(n + 1).padStart(2, "0")} &nbsp;·&nbsp; ${label}</figcaption>
      </figure>`).join("");
    pagesEl.scrollTop = 0;
    dlg.scrollTop = 0;
  }

  function open(slug, push) {
    const i = CASES.findIndex(c => c.slug === slug);
    if (i < 0) return;
    render(i);
    if (!dlg.open) dlg.showModal();
    if (push) history.replaceState(null, "", "#" + slug);
  }

  function close() {
    if (dlg.open) dlg.close();
  }

  dlg.addEventListener("close", () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest("[data-close]")) close();
    const step = e.target.closest("[data-step]");
    if (step) open(CASES[(current + Number(step.dataset.step) + CASES.length) % CASES.length].slug, true);
  });

  document.querySelectorAll("[data-case]").forEach(a => {
    a.addEventListener("click", e => { e.preventDefault(); open(a.dataset.case, true); });
  });

  // Deep links, e.g. branding.html#tidewater, open straight to that barn.
  if (location.hash) open(location.hash.slice(1), false);
})();
