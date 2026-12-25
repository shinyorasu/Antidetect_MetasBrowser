/* ==========================================================================
   MetasBrowser site: language switch, menu, reveal, download links.
   No dependencies. Everything is driven by assets/js/config.js and i18n.js.
   ========================================================================== */

(function () {
  "use strict";

  var SITE = window.METAS_SITE || {};
  var DICT = window.METAS_I18N || {};
  var SUPPORTED = ["ru", "en"];
  var page = document.body.getAttribute("data-page") || "home";
  var current = "ru";
  var currentTheme = "light";
  var root = document.documentElement;

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call(
      (scope || document).querySelectorAll(selector)
    );
  }

  function lookup(key, lang) {
    var table = DICT[lang || current] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    var fallback = DICT.ru || {};
    if (Object.prototype.hasOwnProperty.call(fallback, key)) {
      return fallback[key];
    }
    return null;
  }

  function t(key) {
    var value = lookup(key);
    return value === null ? key : value;
  }

  function updateThemeControls() {
    var label = lookup(
      currentTheme === "dark" ? "theme.toLight" : "theme.toDark"
    );
    if (label === null) {
      label = currentTheme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
    $$("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", currentTheme);
    root.style.colorScheme = currentTheme;
    var meta = $('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", currentTheme === "dark" ? "#09090b" : "#f7f8fa");
    }
    try {
      localStorage.setItem("metas.theme", currentTheme);
    } catch (error) {
      /* ignore */
    }
    updateThemeControls();
  }

  function initTheme() {
    var saved = "light";
    try {
      var value = localStorage.getItem("metas.theme");
      if (value === "dark" || value === "light") {
        saved = value;
      }
    } catch (error) {
      /* storage can be blocked */
    }
    applyTheme(saved);
    $$("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    });
  }

  function detectLang() {
    var query = "";
    try {
      query = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
    } catch (error) {
      query = "";
    }
    if (SUPPORTED.indexOf(query) !== -1) {
      return query;
    }
    try {
      var saved = (localStorage.getItem("metas.lang") || "").toLowerCase();
      if (SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (error) {
      /* storage can be blocked */
    }
    var browser = (navigator.language || "ru").toLowerCase();
    return browser.indexOf("ru") === 0 ? "ru" : "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("metas.lang", lang);
    } catch (error) {
      /* ignore */
    }
    try {
      var url = new URL(location.href);
      if (lang === "ru") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", lang);
      }
      history.replaceState(null, "", url.toString());
    } catch (error) {
      /* file:// or restricted history */
    }
  }

  function installerConfigured() {
    return Boolean((SITE.downloadUrl || "").trim());
  }

  function prepareInstaller() {
    var ready = installerConfigured();
    var url = (SITE.downloadUrl || "").trim();
    var fileName = url.split("/").pop().split("?")[0].split("#")[0];

    $$("[data-installer]").forEach(function (el) {
      el.setAttribute("href", ready ? url : "contact.html");
      if (ready) {
        el.setAttribute("download", fileName || "MetasBrowser.zip");
      } else {
        el.removeAttribute("download");
      }
    });

    $$("[data-installer-label]").forEach(function (el) {
      el.setAttribute(
        "data-i18n",
        ready ? "download.cta.ready" : "download.cta.pending"
      );
    });

    $$("[data-installer-note]").forEach(function (el) {
      el.hidden = ready;
    });
  }

  function applyContacts() {
    var telegram = String(SITE.telegram || "").replace(/^@/, "").trim();
    var community = String(SITE.community || "").replace(/^@/, "").trim();
    var email = String(SITE.email || "").trim();

    if (telegram) {
      $$('[data-contact="telegram"]').forEach(function (el) {
        el.setAttribute("href", "https://t.me/" + telegram);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      });
    }

    if (community) {
      $$('[data-contact="community"]').forEach(function (el) {
        el.setAttribute("href", "https://t.me/" + community);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      });
    }

    if (email) {
      $$('[data-contact="email"]').forEach(function (el) {
        el.setAttribute("href", "mailto:" + email);
      });
    }

    $$('[data-contact-value="telegram"]').forEach(function (el) {
      el.textContent = telegram ? "t.me/" + telegram : "";
    });

    $$('[data-contact-value="community"]').forEach(function (el) {
      el.textContent = community ? "t.me/" + community : "";
    });

    $$('[data-contact-value="email"]').forEach(function (el) {
      el.textContent = email;
    });
  }

  function setMenuLabel() {
    var header = $(".site-header");
    var toggle = $(".menu-toggle");
    if (!header || !toggle) {
      return;
    }
    var open = header.classList.contains("nav-open");
    toggle.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menu"));
  }

  function applyLang(lang) {
    current = lang;
    root.lang = lang;
    root.setAttribute("data-lang", lang);

    $$(".stage-shot").forEach(function (img) {
      var src = img.getAttribute("data-src-" + lang);
      if (src && img.getAttribute("src") !== src) {
        img.setAttribute("src", src);
      }
      var label = lookup("home.stage." + img.getAttribute("data-app-shot"), lang);
      if (label !== null) {
        img.alt = label + ": MetasBrowser";
      }
    });

    $$("[data-i18n]").forEach(function (el) {
      var value = lookup(el.getAttribute("data-i18n"));
      if (value !== null) {
        el.textContent = value;
      }
    });

    $$("[data-i18n-html]").forEach(function (el) {
      var value = lookup(el.getAttribute("data-i18n-html"));
      if (value !== null) {
        el.innerHTML = value;
      }
    });

    $$("[data-i18n-aria]").forEach(function (el) {
      var value = lookup(el.getAttribute("data-i18n-aria"));
      if (value !== null) {
        el.setAttribute("aria-label", value);
      }
    });

    $$("[data-i18n-placeholder]").forEach(function (el) {
      var value = lookup(el.getAttribute("data-i18n-placeholder"));
      if (value !== null) {
        el.setAttribute("placeholder", value);
      }
    });

    var title = lookup("meta." + page + ".title");
    if (title !== null) {
      document.title = title;
      var ogTitle = $('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute("content", title);
      }
      var twitterTitle = $('meta[name="twitter:title"]');
      if (twitterTitle) {
        twitterTitle.setAttribute("content", title);
      }
    }

    var description = lookup("meta." + page + ".desc");
    var metaDescription = $('meta[name="description"]');
    if (description !== null && metaDescription) {
      metaDescription.setAttribute("content", description);
    }
    var ogDescription = $('meta[property="og:description"]');
    if (description !== null && ogDescription) {
      ogDescription.setAttribute("content", description);
    }
    var twitterDescription = $('meta[name="twitter:description"]');
    if (description !== null && twitterDescription) {
      twitterDescription.setAttribute("content", description);
    }

    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", lang === "ru" ? "ru_RU" : "en_US");
    }

    $$("[data-lang-btn]").forEach(function (button) {
      var active = button.getAttribute("data-lang-btn") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    setMenuLabel();
    saveLang(lang);
    updateThemeControls();
    root.classList.remove("i18n-loading");
  }

  function initLanguage() {
    $$("[data-lang-btn]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLang(button.getAttribute("data-lang-btn"));
      });
    });
    applyLang(detectLang());
  }

  function initMenu() {
    var header = $(".site-header");
    var toggle = $(".menu-toggle");
    if (!header || !toggle) {
      return;
    }

    function close() {
      header.classList.remove("nav-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      setMenuLabel();
    }

    function open() {
      header.classList.add("nav-open");
      document.body.classList.add("menu-open");
      toggle.setAttribute("aria-expanded", "true");
      setMenuLabel();
      var firstLink = header.querySelector(".nav-links a");
      if (firstLink) {
        firstLink.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (header.classList.contains("nav-open")) {
        close();
      } else {
        open();
      }
    });

    $$(".nav-links a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        close();
        toggle.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 901px)");
    var onChange = function (event) {
      if (event.matches) {
        close();
      }
    };
    if (desktop.addEventListener) {
      desktop.addEventListener("change", onChange);
    } else if (desktop.addListener) {
      desktop.addListener(onChange);
    }
  }

  function initHeaderScroll() {
    var header = $(".site-header");
    if (!header) {
      return;
    }
    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? window.scrollY / max : 0;
      progress = Math.min(1, Math.max(0, progress));
      header.style.setProperty("--scroll-progress", progress.toFixed(4));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  function initFaq() {
    var items = $$(".faq-list details");
    if (!items.length) {
      return;
    }

    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) {
          return;
        }
        items.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  }

  function initAppStage() {
    var stage = $("[data-app-stage]");
    if (!stage) {
      return;
    }

    var shots = $$(".stage-shot", stage);
    var tabs = $$("[data-app-tab]", stage);
    var visible = false;
    var index = 0;
    var interval = 5000;
    var progress = 0;
    var running = false;
    var raf = 0;
    var lastTime = 0;

    if (!shots.length || !tabs.length) {
      return;
    }

    var stageScreen = $(".stage-screen", stage);
    var stageOpen = $("[data-stage-open]", stage);
    var lightbox = $("[data-stage-lightbox]");
    var lightboxImage = lightbox ? $("[data-lightbox-image]", lightbox) : null;
    var lightboxMedia = lightbox ? $("[data-lightbox-media]", lightbox) : null;
    var lightboxCaption = lightbox ? $("[data-lightbox-caption]", lightbox) : null;
    var lightboxCounter = lightbox ? $("[data-lightbox-counter]", lightbox) : null;
    var lightboxPrev = lightbox ? $("[data-lightbox-prev]", lightbox) : null;
    var lightboxNext = lightbox ? $("[data-lightbox-next]", lightbox) : null;
    var lightboxClose = lightbox
      ? $("[data-lightbox-close].stage-lightbox-btn", lightbox)
      : null;
    var lastFocus = null;

    function pad2(value) {
      return (value < 10 ? "0" : "") + value;
    }

    function sectionName(sectionIndex) {
      var label = tabs[sectionIndex].querySelector("span:last-child");
      return label ? label.textContent.trim() : "";
    }

    function resetLightbox() {
      if (!lightboxMedia) {
        return;
      }
      if (lightboxMedia.scrollWidth > lightboxMedia.clientWidth) {
        lightboxMedia.scrollLeft = 0;
      }
    }

    function syncLightbox() {
      if (!lightbox || lightbox.hidden || !lightboxImage) {
        return;
      }
      var label = sectionName(index);
      var src = shots[index].getAttribute("src");
      if (lightboxImage.getAttribute("src") !== src) {
        lightboxImage.setAttribute("src", src);
      }
      lightboxImage.alt = label ? label + ": MetasBrowser" : "MetasBrowser";
      if (lightboxCaption) {
        lightboxCaption.textContent = label;
      }
      if (lightboxCounter) {
        lightboxCounter.textContent =
          pad2(index + 1) + " / " + pad2(shots.length);
      }
      window.requestAnimationFrame(resetLightbox);
    }

    function openLightbox(trigger) {
      if (!lightbox) {
        return;
      }
      lastFocus = trigger || stageOpen || document.activeElement;
      lightbox.hidden = false;
      root.classList.add("lightbox-open");
      document.body.classList.add("lightbox-open");
      stop();
      syncLightbox();
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) {
        return;
      }
      lightbox.hidden = true;
      root.classList.remove("lightbox-open");
      document.body.classList.remove("lightbox-open");
      var target = lastFocus;
      lastFocus = null;
      if (target && typeof target.focus === "function") {
        target.focus();
      }
      if (!document.hidden) {
        start();
      }
    }

    function initLightbox() {
      if (!lightbox) {
        return;
      }

      if (stageScreen) {
        stage.addEventListener("click", function (event) {
          if (event.target.closest("button, a")) {
            return;
          }
          var rect = stageScreen.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            return;
          }
          openLightbox(stageOpen);
        });
      }

      if (stageOpen) {
        stageOpen.addEventListener("click", function (event) {
          event.stopPropagation();
          openLightbox(stageOpen);
        });
      }

      lightbox.addEventListener("click", function (event) {
        if (event.target.closest("[data-lightbox-close]")) {
          event.preventDefault();
          closeLightbox();
        }
      });

      if (lightboxPrev) {
        lightboxPrev.addEventListener("click", function () {
          show(index - 1);
        });
      }

      if (lightboxNext) {
        lightboxNext.addEventListener("click", function () {
          show(index + 1);
        });
      }

      if (lightboxImage) {
        lightboxImage.addEventListener("load", resetLightbox);
      }

      document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) {
          return;
        }

        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
          return;
        }

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(index - 1);
          return;
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          show(index + 1);
          return;
        }

        if (event.key !== "Tab") {
          return;
        }

        var focusables = $$("button", lightbox).filter(function (button) {
          return button.offsetParent !== null;
        });
        if (!focusables.length) {
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (!lightbox.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });

      window.addEventListener("resize", function () {
        if (!lightbox.hidden) {
          resetLightbox();
        }
      });

      $$("[data-lang-btn]").forEach(function (button) {
        button.addEventListener("click", function () {
          if (!lightbox.hidden) {
            syncLightbox();
          }
        });
      });
    }

    function setProgress(value) {
      progress = Math.min(1, Math.max(0, value));
      stage.style.setProperty(
        "--stage-progress",
        (progress * 100).toFixed(2) + "%"
      );
    }

    function show(next) {
      index = (next + shots.length) % shots.length;
      shots.forEach(function (shot, i) {
        var active = i === index;
        shot.classList.toggle("is-active", active);
        shot.setAttribute("aria-hidden", active ? "false" : "true");
      });
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", active ? "true" : "false");
      });
      setProgress(0);
      syncLightbox();
    }

    function tick(now) {
      if (!running) {
        return;
      }
      if (!lastTime) {
        lastTime = now;
      }
      var delta = Math.min(now - lastTime, 250);
      lastTime = now;
      progress += delta / interval;
      if (progress >= 1) {
        show(index + 1);
      }
      setProgress(progress);
      raf = window.requestAnimationFrame(tick);
    }

    function stop() {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTime = 0;
    }

    function start() {
      if (
        running ||
        document.hidden ||
        !visible ||
        (lightbox && !lightbox.hidden)
      ) {
        return;
      }
      running = true;
      lastTime = 0;
      raf = window.requestAnimationFrame(tick);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        show(i);
        start();
      });
    });

    stage.addEventListener("focusin", stop);
    stage.addEventListener("focusout", function (event) {
      if (!stage.contains(event.relatedTarget)) {
        start();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(stage);
    } else {
      visible = true;
      start();
    }

    initLightbox();
    show(0);
  }

  function initNavSpy() {
    if (page !== "home") {
      return;
    }

    var links = $$('.nav-links a[href^="#"]');
    var targets = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        var el = document.getElementById(id);
        return el ? { id: id, el: el, link: link } : null;
      })
      .filter(Boolean);

    if (!targets.length) {
      return;
    }

    function update() {
      var active = targets[0].id;
      var line = window.scrollY + 140;
      var bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (bottom) {
        active = targets[targets.length - 1].id;
      } else {
        targets.forEach(function (target) {
          var top = target.el.getBoundingClientRect().top + window.scrollY;
          if (top <= line) {
            active = target.id;
          }
        });
      }

      targets.forEach(function (target) {
        if (target.id === active) {
          target.link.setAttribute("aria-current", "page");
        } else {
          target.link.removeAttribute("aria-current");
        }
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("hashchange", update);
  }

  function initReveal() {
    var elements = $$(".reveal");
    if (!elements.length) {
      return;
    }

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    root.classList.add("reveal-armed");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initAnalytics() {
    var id = Number(SITE.metrikaId);
    if (!id || id < 1) {
      return;
    }

    function goalForLink(link) {
      if (!link || !link.getAttribute) {
        return "";
      }
      var href = link.getAttribute("href") || "";
      var contact = link.getAttribute("data-contact");
      if (
        link.hasAttribute("data-installer") ||
        /\/MetasBrowser\.exe(?:[?#]|$)/i.test(href)
      ) {
        return "download_exe";
      }
      if (
        contact === "telegram" ||
        /^https?:\/\/(?:t\.me|telegram\.me)\/metasbrowser(?:bot)?\/?(?:[?#]|$)/i.test(
          href
        )
      ) {
        return "click_telegram";
      }
      if (
        contact === "community" ||
        /^https?:\/\/(?:t\.me|telegram\.me)\/MetasNodeFREE\/?(?:[?#]|$)/i.test(
          href
        )
      ) {
        return "click_community";
      }
      if (contact === "email" || /^mailto:/i.test(href)) {
        return "click_email";
      }
      return "";
    }

    function track(event) {
      if (!event.target || !event.target.closest) {
        return;
      }
      var link = event.target.closest("a");
      var goal = goalForLink(link);
      if (goal && typeof window.ym === "function") {
        window.ym(id, "reachGoal", goal);
      }
    }

    document.addEventListener("click", track);
    document.addEventListener("auxclick", function (event) {
      if (event.button === 1) {
        track(event);
      }
    });
  }

  function initYear() {
    var year = new Date().getFullYear();
    $$("[data-year]").forEach(function (el) {
      el.textContent = String(year);
    });
  }

  function init() {
    prepareInstaller();
    applyContacts();
    initTheme();
    initLanguage();
    initMenu();
    initHeaderScroll();
    initNavSpy();
    initFaq();
    initAppStage();
    initReveal();
    initAnalytics();
    initYear();
  }

  init();
})();
