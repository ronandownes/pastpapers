(function resourceHome() {
  function init() {
    if (document.querySelector("[data-wcm-home]")) return;

    const home = document.createElement("a");
    home.href = "https://ronandownes.github.io/";
    home.className = "wcm-home";
    home.dataset.wcmHome = "true";
    home.title = "Well Connected home";
    home.setAttribute("aria-label", "Well Connected home");
    if (window.parent !== window) home.target = "_top";
    home.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true" width="29" height="29"><circle cx="7" cy="7" r="5.5" fill="#E63329"/><circle cx="33" cy="7" r="5.5" fill="#3FAE49"/><circle cx="7" cy="33" r="5.5" fill="#2D7DD2"/><circle cx="33" cy="33" r="5.5" fill="#1A1A1A" stroke="#aaa" stroke-width=".5"/><circle cx="20" cy="20" r="5.5" fill="#858585"/></svg><span>Well Connected</span>';

    const css = document.createElement("style");
    css.textContent = `
      .book-abcd-quick-links, .wc-quick-links, .maths-quick-links { display: none !important; }
      .wcm-home {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 8px !important;
        flex: 0 0 auto !important;
        width: auto !important;
        height: auto !important;
        min-height: 40px !important;
        padding: 5px 6px !important;
        margin: 0 !important;
        border: 0 !important;
        border-radius: 4px !important;
        background: transparent !important;
        box-shadow: none !important;
        color: inherit !important;
        text-decoration: none !important;
        font: 600 1rem/1.2 system-ui, sans-serif !important;
        vertical-align: middle !important;
      }
      .wcm-home svg {
        display: block !important;
        width: 29px !important;
        height: 29px !important;
        margin: 0 !important;
        flex: none !important;
      }
      .wcm-home:hover { background: #edf3fa !important; }
      .wcm-home:focus-visible { outline: 3px solid #2879c9 !important; outline-offset: 3px !important; }
      .wcm-home.wcm-fallback {
        position: fixed !important;
        top: 6px !important;
        left: 6px !important;
        z-index: 9999 !important;
        background: white !important;
        color: #233044 !important;
      }
      @media print { .wcm-home { display: none !important; } }
    `;
    document.head.append(css);

    const image = document.querySelector('img[src*="four-dots.svg"], img[src*="maths-logo.svg"], img[src*="brand-inline.svg"]');
    const target = document.querySelector("header details#menu:has(.logo)") ||
      document.querySelector("header nav.dots") ||
      (image && (image.closest("a") || image)) ||
      document.querySelector("header .logo");
    if (target) {
      target.replaceWith(home);
    } else {
      const header = document.querySelector("header, .sitehead, .topbar");
      if (header) header.prepend(home);
      else {
        home.classList.add("wcm-fallback");
        document.body.append(home);
      }
    }

    // These legacy header links were already replaced by the resource menu.
    if (location.pathname.startsWith("/formulas/")) {
      document.querySelectorAll('header > a[href="../ft/"], header > a[href="../book/"], header > a[href="../apps/"], header > a[href="../calculator/"]').forEach(link => link.remove());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

