document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    const setOpen = open => {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      siteNav.classList.toggle("open", open);
      if (open) siteNav.scrollTop = 0;
    };

    navToggle.addEventListener("click", () => {
      const opening = navToggle.getAttribute("aria-expanded") !== "true";
      setOpen(opening);
      if (opening) siteNav.querySelector("a")?.focus({ preventScroll: true });
    });

    siteNav.addEventListener("click", event => {
      if (event.target.closest("a") && siteNav.classList.contains("open")) {
        setOpen(false);
        navToggle.focus({ preventScroll: true });
      }
    });

    window.matchMedia("(max-width: 760px)").addEventListener?.("change", () => setOpen(false));

    document.addEventListener("click", event => {
      if (!navToggle.contains(event.target) && !siteNav.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && siteNav.classList.contains("open")) {
        setOpen(false);
        navToggle.focus();
      }
    });
  }

  // Browsers can block clipboard writes even on HTTPS.
  document.querySelectorAll(".bibtex-copy").forEach(button => {
    const citation = button.parentElement.querySelector("code");
    let reset;
    button.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(citation.textContent);
        button.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected · Copy manually";
      }
      reset = setTimeout(() => { button.textContent = "Copy"; }, 3000);
    });
  });

  // Dark mode toggle; the choice is remembered per browser, otherwise the system setting wins.
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
    const sync = () => themeToggle.setAttribute("aria-pressed", String(isDark()));

    themeToggle.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        // Storage can be unavailable (private mode); the toggle still works for this page view.
      }
      sync();
    });

    systemDark.addEventListener?.("change", sync);
    sync();
  }
});
