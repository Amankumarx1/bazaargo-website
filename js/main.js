(function () {
  const cfg = window.BAZAARGO_CONFIG || {};

  // 1. Mobile Hamburger Menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileNavDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("open")) {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // 1b. Header Scroll Elevation & Progressive Scroll-Reveal
  const headerEl = document.querySelector(".site-header");
  if (headerEl) {
    const syncHeaderShadow = function () {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    syncHeaderShadow();
    window.addEventListener("scroll", syncHeaderShadow, { passive: true });
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealNodes = document.querySelectorAll("[data-reveal]");
  if (!prefersReduced && revealNodes.length > 0 && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-enabled");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealNodes.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    });
  }

  // 2. Scroll-spy on Homepage Navigation
  const isHome =
    window.location.pathname === "/" ||
    window.location.pathname === "/index.html" ||
    window.location.pathname.endsWith("/index.html");
  if (isHome) {
    const spyLinks = Array.from(document.querySelectorAll("[data-nav-section]"));
    const sectionIds = ["top", "about", "categories", "how-it-works", "features", "partner", "download", "faq"];

    function updateActiveNav() {
      const y = window.scrollY + 135;
      let current = "top";
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= y) {
          current = sectionIds[i];
        }
      }
      spyLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-nav-section") === current);
      });
    }

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
  }

  // 3. Illustrative Smartphone Preview Tabs (+ Arrow key support)
  const phoneTabs = Array.from(document.querySelectorAll("[data-phone-tab]"));
  const phonePanels = document.querySelectorAll("[data-phone-panel]");
  if (phoneTabs.length > 0 && phonePanels.length > 0) {
    function activatePhoneTab(btn) {
      const target = btn.getAttribute("data-phone-tab");
      phoneTabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
      phonePanels.forEach(function (panel) {
        if (panel.getAttribute("data-phone-panel") === target) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    }

    phoneTabs.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        activatePhoneTab(btn);
      });
      btn.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          const nextIdx =
            ev.key === "ArrowRight"
              ? (idx + 1) % phoneTabs.length
              : (idx - 1 + phoneTabs.length) % phoneTabs.length;
          phoneTabs[nextIdx].focus();
          activatePhoneTab(phoneTabs[nextIdx]);
        }
      });
    });
  }

  // 4. Download Section Mode, Dynamic Live QR & SHA-256 Copy
  const mode = (cfg.appDownloadMode || "apk").toLowerCase();
  let activeUrl = "";
  let buttonText = "Android Release Coming Soon";
  let isDirectApk = false;

  if (mode === "play_store" && cfg.playStoreUrl) {
    activeUrl = cfg.playStoreUrl;
    buttonText = "Get on Google Play";
  } else if (mode === "apk" && cfg.apkDownloadUrl) {
    activeUrl = cfg.apkDownloadUrl.startsWith("http")
      ? cfg.apkDownloadUrl
      : window.location.origin + (cfg.apkDownloadUrl.startsWith("/") ? "" : "/") + cfg.apkDownloadUrl;
    buttonText = "Download BazaarGo for Android";
    isDirectApk = true;
  }

  const downloadCta = document.getElementById("primaryDownloadBtn");
  const downloadNotice = document.getElementById("downloadNotice");
  if (downloadCta) {
    if (activeUrl) {
      downloadCta.setAttribute("href", isDirectApk ? cfg.apkDownloadUrl : activeUrl);
      if (isDirectApk) {
        downloadCta.setAttribute("download", "BaazarGo.apk");
        downloadCta.addEventListener("click", function () {
          if (downloadNotice) {
            downloadNotice.hidden = false;
            downloadNotice.textContent =
              "Download started. Open BaazarGo.apk from your Downloads folder to install.";
          }
        });
      } else {
        downloadCta.setAttribute("target", "_blank");
        downloadCta.setAttribute("rel", "noopener noreferrer");
      }
      const labelEl = downloadCta.querySelector("[data-btn-label]");
      if (labelEl) labelEl.textContent = buttonText;
    } else {
      downloadCta.setAttribute("href", "/contact?topic=android-release");
      const labelEl = downloadCta.querySelector("[data-btn-label]");
      if (labelEl) labelEl.textContent = "Android Release Coming Soon";
    }
  }

  // Render QR code ONLY for verified active destination
  const qrHolder = document.getElementById("qrSvgHolder");
  const qrPanel = document.getElementById("qrPanel");
  const qrLocalHint = document.getElementById("qrLocalHint");
  if (qrHolder && qrPanel) {
    if (activeUrl && window.BazaarGoQRCode && typeof window.BazaarGoQRCode.toString === "function") {
      window.BazaarGoQRCode.toString(
        activeUrl,
        {
          type: "svg",
          margin: 4,
          errorCorrectionLevel: "M",
          width: 168,
          color: { dark: "#000000", light: "#FFFFFF" },
        },
        function (err, svg) {
          if (!err && svg) {
            qrHolder.innerHTML = svg;
          }
        }
      );
      if (qrLocalHint && (activeUrl.indexOf("://localhost") !== -1 || activeUrl.indexOf("://127.0.0.1") !== -1)) {
        qrLocalHint.hidden = false;
      }
    } else {
      qrPanel.hidden = true;
    }
  }

  // Copy SHA-256 Checksum
  const copyBtn = document.getElementById("copyShaBtn");
  if (copyBtn && cfg.apkSha256) {
    copyBtn.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(cfg.apkSha256);
        copyBtn.textContent = "Copied";
        setTimeout(function () {
          copyBtn.textContent = "Copy Hash";
        }, 2500);
      } catch {
        if (downloadNotice) {
          downloadNotice.hidden = false;
          downloadNotice.textContent = "SHA-256: " + cfg.apkSha256;
        }
      }
    });
  }

  // 5. Accessible FAQ Accordion
  const faqBtns = document.querySelectorAll(".faq-btn");
  faqBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      faqBtns.forEach(function (other) {
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (panel) panel.setAttribute("hidden", "");
      });
      if (!expanded) {
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", "true");
        if (panel) panel.removeAttribute("hidden");
      }
    });
  });

  // 6. Contact & Partnership Form Validation + Submission
  const contactForm = document.getElementById("bazaargoContactForm");
  if (contactForm) {
    const startedAt = Date.now();
    const alertBox = document.getElementById("contactFormAlert");

    function showAlert(kind, html) {
      if (!alertBox) return;
      alertBox.hidden = false;
      alertBox.className = "alert " + (kind === "success" ? "alert-success" : "alert-error");
      alertBox.innerHTML = html;
    }

    contactForm.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      const honeypot = (contactForm.querySelector('[name="_website"]') || {}).value || "";
      if (honeypot.trim().length > 0) {
        showAlert("success", "<strong>Submitted</strong> — Inquiry filtered.");
        return;
      }
      if (Date.now() - startedAt < 1000) {
        showAlert("error", "Please take a moment to review your message before submitting.");
        return;
      }

      const name = (contactForm.querySelector('[name="name"]') || {}).value.trim();
      const email = (contactForm.querySelector('[name="email"]') || {}).value.trim();
      const inquiryType = (contactForm.querySelector('[name="inquiryType"]') || {}).value || "support";
      const subject = (contactForm.querySelector('[name="subject"]') || {}).value.trim();
      const message = (contactForm.querySelector('[name="message"]') || {}).value.trim();

      if (name.length < 2) {
        showAlert("error", "Please enter your full name (at least 2 characters).");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert("error", "Please enter a valid email address.");
        return;
      }
      if (subject.length < 3) {
        showAlert("error", "Please enter a subject (at least 3 characters).");
        return;
      }
      if (message.length < 10) {
        showAlert("error", "Please describe your message in at least 10 characters.");
        return;
      }

      const refId = "BG-" + Math.random().toString(16).slice(2, 8).toUpperCase();
      const endpoint = (cfg.contactFormEndpoint || "").trim();

      if (endpoint && endpoint.startsWith("https://")) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ referenceId: refId, name: name, email: email, inquiryType: inquiryType, subject: subject, message: message }),
          });
          if (!res.ok) throw new Error("Submission failed");
          contactForm.reset();
          showAlert("success", "<strong>Message Sent</strong> — Reference ID: <code>" + refId + "</code>");
          return;
        } catch {
          showAlert("error", "Unable to reach the configured submission endpoint. Please try again.");
          return;
        }
      }

      if (cfg.supportEmail) {
        const mailto =
          "mailto:" +
          encodeURIComponent(cfg.supportEmail) +
          "?subject=" +
          encodeURIComponent("[" + inquiryType.toUpperCase() + " · " + refId + "] " + subject) +
          "&body=" +
          encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
        window.location.href = mailto;
      }

      contactForm.reset();
      showAlert(
        "success",
        "<strong>Inquiry Validated</strong> — Reference ID: <code>" +
          refId +
          "</code>. Configure <code>contactFormEndpoint</code> or <code>supportEmail</code> in <code>js/site-config.js</code> for live inbox forwarding."
      );
    });
  }

  // 7. Dynamic Copyright Year & Optional Configured Links
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  if (cfg.supportEmail) {
    document.querySelectorAll("[data-support-email-slot]").forEach(function (el) {
      el.hidden = false;
      const a = el.querySelector("a");
      if (a) {
        a.href = "mailto:" + cfg.supportEmail;
        a.textContent = cfg.supportEmail;
      }
    });
  }

  if (cfg.instagramUrl || cfg.youtubeUrl) {
    const socialSlot = document.getElementById("footerSocialSlot");
    if (socialSlot) socialSlot.hidden = false;
    if (cfg.instagramUrl) {
      const ig = document.getElementById("footerInstagram");
      if (ig) {
        ig.hidden = false;
        ig.href = cfg.instagramUrl;
      }
    }
    if (cfg.youtubeUrl) {
      const yt = document.getElementById("footerYouTube");
      if (yt) {
        yt.hidden = false;
        yt.href = cfg.youtubeUrl;
      }
    }
  }
})();
