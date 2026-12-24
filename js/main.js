(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5511930960247";
  const TIME_ZONE = "America/Sao_Paulo";
  const CONSENT_KEY = "asklea-cookies";

  const SCHEDULE = {
    0: null,
    1: [10, 20],
    2: [10, 20],
    3: [10, 20],
    4: [10, 20],
    5: [9, 19],
    6: [9, 14],
  };

  const WEEKDAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const ENGLISH_WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const desktopQuery = window.matchMedia("(min-width: 992px)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const pad = (number) => String(number).padStart(2, "0");
  const whatsappLink = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  function initWhatsAppFeedback() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-wa]");
      if (!link || reducedMotionQuery.matches) return;

      link.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.94)" }, { transform: "scale(1)" }],
        { duration: 220 }
      );
    });
  }

  function initNavigation() {
    const header = $(".site-header");
    const menuButton = $(".nav-toggle");
    const nav = $("#site-nav");
    const submenuItem = $(".has-sub");
    const submenuButton = $(".sub-toggle");
    const submenu = $("#submenu-tratamentos");

    const setMenu = (open) => {
      if (!menuButton || !nav) return;
      nav.classList.toggle("is-open", open);
      header?.classList.toggle("is-menu-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };

    const setSubmenu = (open) => {
      if (!submenuButton || !submenu) return;
      submenu.classList.toggle("is-open", open);
      submenuButton.setAttribute("aria-expanded", String(open));
    };

    menuButton?.addEventListener("click", () =>
      setMenu(!nav.classList.contains("is-open"))
    );
    submenuButton?.addEventListener("click", () =>
      setSubmenu(desktopQuery.matches || !submenu.classList.contains("is-open"))
    );

    submenuItem?.addEventListener("mouseenter", () => {
      if (desktopQuery.matches) setSubmenu(true);
    });
    submenuItem?.addEventListener("mouseleave", () => {
      submenuItem.classList.remove("is-dismissed");
      if (desktopQuery.matches) setSubmenu(false);
    });
    submenuItem?.addEventListener("click", (event) => {
      if (desktopQuery.matches && event.target.closest("#submenu-tratamentos a")) {
        submenuItem.classList.add("is-dismissed");
      }
    });
    submenuItem?.addEventListener("focusin", () => {
      if (desktopQuery.matches) setSubmenu(true);
    });
    submenuItem?.addEventListener("focusout", (event) => {
      if (!submenuItem.contains(event.relatedTarget)) {
        if (!submenuItem.matches(":hover")) {
          submenuItem.classList.remove("is-dismissed");
        }
        if (desktopQuery.matches) setSubmenu(false);
      }
    });

    nav?.addEventListener("click", (event) => {
      if (!event.target.closest("a")) return;
      setMenu(false);
      setSubmenu(false);
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".has-sub")) submenuItem?.classList.remove("is-dismissed");
      if (event.target.closest(".site-header")) return;
      setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      const menuWasOpen = nav?.classList.contains("is-open");
      setMenu(false);
      setSubmenu(false);
      if (menuWasOpen) menuButton.focus();
    });
  }

  function initAnchorOffset() {
    const header = $(".site-header");
    const root = document.documentElement;

    const updateOffset = () => {
      if (header) {
        root.style.setProperty("--header-offset", `${header.offsetHeight + 12}px`);
      }
    };

    const alignToHash = () => {
      if (!location.hash) return;

      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* endereço malformado: usa o texto como veio */
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    window.addEventListener("load", () => {
      updateOffset();
      alignToHash();
      root.classList.add("smooth-scroll");
    });
    document.fonts?.ready.then(alignToHash);
  }

  function initReveal() {
    const items = $$("[data-reveal]");
    if (!items.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("is-pending");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    items
      .filter((item) => item.getBoundingClientRect().top > window.innerHeight)
      .forEach((item) => {
        item.classList.add("is-pending");
        observer.observe(item);
      });
  }

  function currentTimeInSaoPaulo() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const partValue = (type) => parts.find((part) => part.type === type).value;

    return {
      day: ENGLISH_WEEKDAYS.indexOf(partValue("weekday")),
      hours: Number(partValue("hour")) % 24,
      minutes: Number(partValue("minute")),
    };
  }

  function initOpeningStatus() {
    const badges = $$("[data-status]");
    if (!badges.length) return;

    const { day, hours, minutes } = currentTimeInSaoPaulo();
    const now = hours + minutes / 60;
    const today = SCHEDULE[day];
    let state = "closed";
    let text = "";

    if (today && now >= today[0] && now < today[1]) {
      state = "open";
      text = `Aberto agora · fecha às ${pad(today[1])}:00`;
    } else {
      for (let offset = 0; offset < 7; offset += 1) {
        const next = SCHEDULE[(day + offset) % 7];
        if (!next || (offset === 0 && now >= next[0])) continue;

        const when =
          offset === 0
            ? "hoje"
            : offset === 1
              ? "amanhã"
              : WEEKDAYS[(day + offset) % 7];
        text = `Fechado · abre ${when} às ${pad(next[0])}:00`;
        break;
      }
    }

    badges.forEach((badge) => {
      badge.dataset.state = state;
      badge.textContent = text;
    });
  }

  function initPolicyDialog() {
    const dialog = $("#policy-dialog");
    const frame = $("#policy-frame");
    const links = $$("[data-open-policy]");
    if (!dialog || !frame || !links.length || typeof dialog.showModal !== "function") return;

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        if (!frame.getAttribute("src")) frame.src = frame.dataset.source;
        dialog.showModal();
      });
    });

    $("[data-close-policy]", dialog)?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  function initWindowMode() {
    if (window.self !== window.top && location.search.includes("janela")) {
      document.documentElement.classList.add("window-mode");
    }
  }

  function initCookieConsent() {
    const banner = $("#cookie-banner");
    if (!banner) return;

    const title = $("#cookie-title");
    const panel = $("#cookie-panel");
    const mapOption = $("#cookie-maps-toggle");
    const customizeButton = $("[data-cookie-customize]");
    const mapBox = $("[data-map]");
    const mapPlaceholder = mapBox ? mapBox.innerHTML : "";

    let choice = null;
    try {
      choice = JSON.parse(localStorage.getItem(CONSENT_KEY));
    } catch {
      choice = null;
    }

    const renderMap = () => {
      if (!mapBox) return;

      if (!choice?.maps) {
        mapBox.innerHTML = mapPlaceholder;
        return;
      }

      const frame = document.createElement("iframe");
      frame.title = "Mapa com a localização da Askléa Odontologia";
      frame.src = mapBox.dataset.mapSrc;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      frame.allowFullscreen = true;
      mapBox.replaceChildren(frame);
    };

    const setPanel = (open) => {
      panel.hidden = !open;
      customizeButton.setAttribute("aria-expanded", String(open));
      customizeButton.textContent = open ? "Salvar escolha" : "Personalizar";
    };

    const openBanner = (expanded) => {
      mapOption.checked = Boolean(choice?.maps);
      setPanel(expanded);
      banner.hidden = false;
    };

    const saveChoice = (maps) => {
      choice = { maps, date: new Date().toISOString() };
      try {
        localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
      } catch {
        /* sem armazenamento: a escolha vale só durante esta visita */
      }
      banner.hidden = true;
      renderMap();
    };

    $("[data-cookie-accept]", banner).addEventListener("click", () => saveChoice(true));
    $("[data-cookie-reject]", banner).addEventListener("click", () => saveChoice(false));
    customizeButton.addEventListener("click", () => {
      if (panel.hidden) setPanel(true);
      else saveChoice(mapOption.checked);
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-consent-map]")) saveChoice(true);
      if (event.target.closest("[data-cookie-settings]")) {
        openBanner(true);
        title?.focus();
      }
    });

    renderMap();
    if (mapBox && !choice) openBanner(false);
  }

  function initContactForm() {
    const form = $("[data-contact-form]");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const name = String(data.get("nome") || "").trim();
      const phone = String(data.get("telefone") || "").trim();
      const message =
        String(data.get("mensagem") || "").trim() || "Gostaria de agendar uma avaliação.";

      window.location.assign(
        whatsappLink(`Olá! Meu nome é ${name} (${phone}). ${message}`)
      );
    });
  }

  function initWhatsAppFloat() {
    const button = $(".wa-float");
    const footer = $(".site-footer");
    if (!button || !footer || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(([entry]) => {
      button.classList.toggle("is-hidden", entry.isIntersecting);
    }).observe(footer);
  }

  function initScrollSpy() {
    const links = $$("[data-spy]");
    const sections = links
      .map((link) => document.getElementById(link.dataset.spy))
      .filter(Boolean);
    if (!sections.length) return;

    let ticking = false;

    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = null;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      });

      links.forEach((link) => {
        if (link.dataset.spy === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  function initRevisionMode() {
    try {
      if (location.search.includes("revisao")) sessionStorage.setItem("revisao", "1");
      if (location.search.includes("sem-revisao")) sessionStorage.removeItem("revisao");
      if (sessionStorage.getItem("revisao") === "1") {
        document.documentElement.classList.add("revisao");
      }
    } catch {
      /* sessionStorage indisponível: segue sem o modo de revisão */
    }
  }

  initRevisionMode();
  initWindowMode();

  document.addEventListener("DOMContentLoaded", () => {
    initWhatsAppFeedback();
    initAnchorOffset();
    initNavigation();
    initReveal();
    initOpeningStatus();
    initPolicyDialog();
    initCookieConsent();
    initContactForm();
    initWhatsAppFloat();
    initScrollSpy();
  });
})();
