(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("bazaargo_web_theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (next === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      localStorage.setItem("bazaargo_web_theme", next);
    });
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3600);
  }

  document.querySelectorAll("[data-apk-download]").forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast("Downloading BaazarGo.apk (30.2 MB). Open your Downloads folder to install.");
    });
  });

  const shaFull = "A9B9112615EEDF078F9ADC21C3AC9FCAEC48646916098C90DF6A54F69412FF5A";
  const copyBtn = document.getElementById("copyChecksumBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shaFull);
        showToast("SHA-256 checksum copied to clipboard.");
      } catch {
        showToast("SHA-256: " + shaFull);
      }
    });
  }

  // Interactive phone showcase tabs
  const tabs = document.querySelectorAll("[data-phone-tab]");
  const panels = document.querySelectorAll("[data-phone-panel]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-phone-tab");
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      panels.forEach((p) => {
        p.style.display = p.getAttribute("data-phone-panel") === target ? "flex" : "none";
      });
    });
  });
})();
