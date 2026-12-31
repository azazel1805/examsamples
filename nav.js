/* Shared top navigation for all pages */
(() => {
  const page = document.body.dataset.page || "exams";
  const links = [
    { id: "exams", href: "index.html", label: "Sınavlar" },
    { id: "yazili", href: "yazili.html", label: "Yazılı Kelimeleri" },
    { id: "sozluk", href: "sozluk.html", label: "Sözlük" }
  ];

  const header = document.getElementById("siteHeader");
  if (!header) return;

  const linkMarkup = links
    .map(
      (l) =>
        `<a class="nav-link${l.id === page ? " active" : ""}" href="${l.href}"${
          l.id === page ? ' aria-current="page"' : ""
        }>${l.label}</a>`
    )
    .join("");

  header.className = "topbar";
  header.innerHTML = `
    <div class="topbar-inner">
      <a class="brand" href="index.html" aria-label="LevelUp English ana sayfa">
        <span class="brand-mark">L<span>+</span></span>
        <span class="brand-copy"><strong>LEVELUP</strong><small>ENGLISH</small></span>
      </a>
      <nav class="nav-links" aria-label="Ana menü">${linkMarkup}</nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menüyü aç">
        <span></span><span></span><span></span>
      </button>
    </div>
    <nav id="mobileMenu" class="mobile-menu hidden" aria-label="Mobil menü">${linkMarkup}</nav>
  `;

  const toggle = header.querySelector(".menu-toggle");
  const menu = header.querySelector("#mobileMenu");
  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    toggle.classList.toggle("open", open);
  };

  toggle.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.classList.contains("hidden")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("hidden") && !header.contains(e.target)) setOpen(false);
  });
})();
