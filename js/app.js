/* ==========================================================================
   FONDAZIONE PLART — INTERACTIVE APPLICATION ENGINE (v2)
   - Millimeter-accurate header-compensated smooth scrolling & tab-aware nav
   - Expanding Panoramic Exhibition Gallery + Fluid Horizontal Visual Strip
   - 12-work uniform Collection Grid + 4-photo Didattica + Napoli & Torino Venues
   - Rete Scientifica inside La Fondazione · 100% file:// & http:// compatible
   ========================================================================== */

(function () {
  "use strict";

  const PLART_DATA = window.PLART_DATA;
  if (!PLART_DATA) return;

  let lenisInstance = null;

  const state = {
    lang: "it",
    programFilter: "all",
    activePanoId: PLART_DATA.exhibitions[0].id,
    worksFilter: "all",
    activePolymer: PLART_DATA.polymers[0].id,
    activeVisionChapter: PLART_DATA.visionChapters[0].id,
    activeEduTab: "scuole",
    activeFoundationTab: "spazi",
    openFaq: 0
  };

  const t = (path) => {
    const parts = path.split(".");
    let cur = PLART_DATA.ui[state.lang];
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p];
      } else {
        return "";
      }
    }
    return cur;
  };

  const loc = (obj, field) => {
    const key = state.lang === "it" ? `${field}It` : `${field}En`;
    return obj[key] ?? obj[field] ?? "";
  };

  const euro = (num) => {
    const formatted = num.toFixed(2).replace(".", state.lang === "it" ? "," : ".");
    return `€ ${formatted}`;
  };

  /* ==========================================================================
     PRECISION HEADER-COMPENSATED SMOOTH SCROLL (Fixes Off-Center Anchor Jumps!)
     ========================================================================== */
  function scrollToAnchor(selector, foundationTab) {
    if (foundationTab) {
      state.activeFoundationTab = foundationTab;
      renderFoundation();
    }
    const target = selector === "#top" ? document.body : document.querySelector(selector);
    if (!target) return;

    const header = document.getElementById("site-header");
    const headerH = header ? header.getBoundingClientRect().height : 108;
    const extraOffset = selector === "#top" ? 0 : 18;
    const topY = selector === "#top"
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH - extraOffset);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisInstance && !prefersReduced) {
      lenisInstance.scrollTo(topY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: topY, behavior: prefersReduced ? "auto" : "smooth" });
    }
  }

  /* ==========================================================================
     1. REAL-TIME NAPLES OPENING HOURS INDICATOR
     ========================================================================== */
  function updateLiveMuseumStatus() {
    const dot = document.getElementById("live-status-dot");
    const text = document.getElementById("live-status-text");
    if (!dot || !text) return;

    const now = new Date();
    let dayIdx = now.getDay();
    let mins = now.getHours() * 60 + now.getMinutes();

    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Rome",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const wkMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const wk = parts.find((p) => p.type === "weekday")?.value;
      const hr = Number(parts.find((p) => p.type === "hour")?.value || 12);
      const mn = Number(parts.find((p) => p.type === "minute")?.value || 0);
      if (wk && wkMap[wk] !== undefined) dayIdx = wkMap[wk];
      mins = hr * 60 + mn;
    } catch {
      // Fallback to local clock
    }

    let isOpen = false;
    let scheduleNote = "";

    if (dayIdx >= 2 && dayIdx <= 5) {
      isOpen = (mins >= 630 && mins < 810) || (mins >= 900 && mins < 1080);
      scheduleNote = "10:30–13:30 / 15:00–18:00";
    } else if (dayIdx === 6) {
      isOpen = mins >= 630 && mins < 810;
      scheduleNote = "10:30–13:30";
    } else {
      isOpen = false;
      scheduleNote = t("status.closedDay");
    }

    dot.classList.toggle("is-closed", !isOpen);
    text.textContent = isOpen
      ? `${t("status.openNow")} · ${scheduleNote}`
      : `${t("status.closedNow")} · ${scheduleNote}`;
  }

  /* ==========================================================================
     2. NAVIGATION DROPDOWNS & OPAQUE MOBILE DRAWER
     ========================================================================== */
  function renderDropdowns() {
    const fill = (elId, items) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = items
        .map(
          (item) => `
        <a class="nav-dropdown__link" href="${item.href}" ${item.tab ? `data-jump-tab="${item.tab}"` : ""}>
          <span class="nav-dropdown__title">${item.label}</span>
          <span class="nav-dropdown__desc">${item.desc}</span>
        </a>`
        )
        .join("");
    };

    fill("dd-fondazione", t("nav.foundationSub"));
    fill("dd-collezione", t("nav.collectionSub"));
  }

  function initHeaderInteractions() {
    const header = document.getElementById("site-header");
    const dropdownItems = Array.from(document.querySelectorAll("[data-dropdown]"));

    const closeAllDropdowns = () => {
      dropdownItems.forEach((item) => {
        item.classList.remove("is-open");
        const btn = item.querySelector(".nav-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    };

    dropdownItems.forEach((item) => {
      const btn = item.querySelector(".nav-trigger");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isCurrentlyOpen = item.classList.contains("is-open");
        closeAllDropdowns();
        if (!isCurrentlyOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-dropdown]")) closeAllDropdowns();
    });

    // Unified anchor handler for millimeter-accurate centering + tab switching
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      closeAllDropdowns();
      closeMobileDrawer();
      const tab = anchor.dataset.jumpTab || null;
      scrollToAnchor(href, tab);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDropdowns();
        closeMobileDrawer();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchDialog();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
      },
      { passive: true }
    );

    // Mobile Drawer
    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("open-mobile-menu");
    const closeBtn = document.getElementById("close-mobile-menu");

    function openMobileDrawer() {
      if (!drawer) return;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn?.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function closeMobileDrawer() {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn?.focus();
    }

    openBtn?.addEventListener("click", openMobileDrawer);
    closeBtn?.addEventListener("click", closeMobileDrawer);
  }

  /* ==========================================================================
     3. HERO HIGHLIGHTS STRIP
     ========================================================================== */
  function renderHeroStrip() {
    const strip = document.getElementById("hero-strip");
    if (!strip) return;
    strip.innerHTML = t("hero.highlights")
      .map(
        (item) => `
      <a class="hero-rail-item" href="${item.href}">
        <span class="hero-rail-item__meta">${item.tag}</span>
        <span class="hero-rail-item__title">${item.title}</span>
        <span class="hero-rail-item__desc">${item.detail}</span>
      </a>`
      )
      .join("");
  }

  /* ==========================================================================
     4. PROGRAMMA & MOSTRE — EXPANDING PANORAMIC GALLERY + ARCHIVE LIST
     ========================================================================== */
  function renderProgram() {
    const filterWrap = document.getElementById("program-filters");
    const panoWrap = document.getElementById("program-panoramic");
    const listWrap = document.getElementById("program-list");
    if (!filterWrap || !panoWrap || !listWrap) return;

    const filters = t("program.filters");
    filterWrap.innerHTML = Object.entries(filters)
      .map(
        ([key, label]) => `
      <button type="button" class="filter-btn" data-program-filter="${key}" aria-pressed="${state.programFilter === key}">${label}</button>`
      )
      .join("");

    const items = PLART_DATA.exhibitions.filter(
      (ex) => state.programFilter === "all" || ex.categories.includes(state.programFilter)
    );

    const panoItems = state.programFilter === "all"
      ? items.filter((i) => i.panoramic)
      : items.slice(0, Math.min(4, items.length));

    if (!panoItems.some((p) => p.id === state.activePanoId) && panoItems.length) {
      state.activePanoId = panoItems[0].id;
    }

    const rest = items.filter((i) => !panoItems.includes(i));

    panoWrap.innerHTML = panoItems
      .map((ex) => {
        const isActive = ex.id === state.activePanoId;
        return `
        <article class="pano-slice ${isActive ? "is-active" : ""}" data-pano-id="${ex.id}" tabindex="0" aria-label="${loc(ex, "title")}">
          <img class="pano-slice__img" src="${ex.image}" alt="${loc(ex, "alt")}" loading="lazy">
          <div class="pano-slice__scrim" aria-hidden="true"></div>
          <span class="pano-slice__badge">${loc(ex, "status")}</span>
          <div class="pano-slice__content">
            <span class="pano-slice__date">${loc(ex, "date")}</span>
            <h3 class="pano-slice__title">${loc(ex, "title")}</h3>
            <div class="pano-slice__details">
              <p class="pano-slice__summary">${loc(ex, "summary")}</p>
              <div class="pano-slice__actions">
                <span style="font-size:var(--text-xs);color:var(--ink-on-dark-muted);">${t("program.curatorLabel")}: ${ex.curator}</span>
                <button type="button" class="btn btn--lime" data-open-exhibition="${ex.id}">
                  <span>${t("program.readSheet")}</span>
                  <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10H16M11 5L16 10L11 15"/></svg>
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Bind smooth hover/click/focus expansion on panoramic slices
    panoWrap.querySelectorAll(".pano-slice").forEach((slice) => {
      const activate = () => {
        const id = slice.dataset.panoId;
        if (state.activePanoId === id) return;
        state.activePanoId = id;
        panoWrap.querySelectorAll(".pano-slice").forEach((s) => {
          s.classList.toggle("is-active", s.dataset.panoId === id);
        });
      };
      slice.addEventListener("pointerenter", () => {
        if (window.matchMedia("(hover: hover)").matches) activate();
      });
      slice.addEventListener("click", (e) => {
        if (!e.target.closest("[data-open-exhibition]")) activate();
      });
      slice.addEventListener("focus", activate);
    });

    listWrap.style.display = rest.length ? "" : "none";
    listWrap.innerHTML = rest
      .map(
        (ex) => `
      <article class="exhibition-row">
        <div class="exhibition-row__thumb">
          <img src="${ex.image}" alt="${loc(ex, "alt")}" loading="lazy">
        </div>
        <div class="exhibition-row__date">
          <div>${loc(ex, "date")}</div>
          <span class="exhibition-row__status">${loc(ex, "status")}</span>
        </div>
        <div>
          <h3 class="exhibition-row__title">${loc(ex, "title")}</h3>
          <p class="exhibition-row__desc">${loc(ex, "summary")}</p>
        </div>
        <div class="exhibition-row__action">
          <button type="button" class="btn btn--outline" data-open-exhibition="${ex.id}">${t("program.readSheet")}</button>
        </div>
      </article>`
      )
      .join("");
  }

  /* ==========================================================================
     5. PLART VISION INTERACTIVE CHAPTERS (3 Unique Visuals)
     ========================================================================== */
  function renderVisionChapters() {
    const wrap = document.getElementById("vision-chapters");
    const specBar = document.getElementById("vision-active-spec");
    const mainImg = document.getElementById("vision-main-img");
    if (!wrap) return;

    const active = PLART_DATA.visionChapters.find((c) => c.id === state.activeVisionChapter) || PLART_DATA.visionChapters[0];
    if (specBar) specBar.textContent = loc(active, "spec");
    if (mainImg && active.image) {
      mainImg.src = active.image;
      mainImg.alt = loc(active, "title");
    }

    wrap.innerHTML = PLART_DATA.visionChapters
      .map((ch) => {
        const open = ch.id === state.activeVisionChapter;
        return `
        <button type="button" class="vision-chapter" aria-expanded="${open}" data-vision-ch="${ch.id}">
          <span class="vision-chapter__head">
            <span class="vision-chapter__num">${ch.num}</span>
            <span class="vision-chapter__title">${loc(ch, "title")}</span>
          </span>
          ${
            open
              ? `<div class="vision-chapter__body">
                  <p>${loc(ch, "desc")}</p>
                  <span class="vision-chapter__spec">${loc(ch, "spec")}</span>
                </div>`
              : ""
          }
        </button>`;
      })
      .join("");
  }

  /* ==========================================================================
     6. COLLEZIONE: RECOGNITIONS, HORIZONTAL VISUAL STRIP, POLYMER ATLAS & 12 WORKS
     ========================================================================== */
  function renderRecognitions() {
    const el = document.getElementById("recognitions-list");
    if (!el) return;
    el.innerHTML = t("collection.recognitions")
      .map(
        (rec) => `
      <div class="recognition-item">
        <span class="recognition-item__year">${rec.year}</span>
        <div>
          <span class="recognition-item__org">${rec.org}</span>
          <span class="recognition-item__desc">${rec.desc}</span>
        </div>
      </div>`
      )
      .join("");
  }

  function renderVisualStrip() {
    const track = document.getElementById("visual-strip-track");
    if (!track) return;
    track.innerHTML = PLART_DATA.visualStrip
      .map(
        (s) => `
      <figure class="strip-slide" style="margin:0;">
        <div class="strip-slide__media ${s.studio ? "strip-slide__media--studio" : ""}">
          <img src="${s.image}" alt="${loc(s, "title")}" loading="lazy">
        </div>
        <figcaption class="strip-slide__body">
          <span class="strip-slide__year">${s.year}</span>
          <span class="strip-slide__title">${loc(s, "title")}</span>
          <p class="strip-slide__caption">${loc(s, "caption")}</p>
        </figcaption>
      </figure>`
      )
      .join("");
    updateStripProgress();
  }

  function updateStripProgress() {
    const track = document.getElementById("visual-strip-track");
    const bar = document.getElementById("strip-progress");
    if (!track || !bar) return;
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const pct = Math.min(100, Math.max(20, 20 + (track.scrollLeft / maxScroll) * 80));
    bar.style.width = `${pct}%`;
  }

  function initVisualStripControls() {
    const track = document.getElementById("visual-strip-track");
    const prev = document.getElementById("strip-prev");
    const next = document.getElementById("strip-next");
    if (!track) return;

    const step = () => Math.min(450, track.clientWidth * 0.78);
    prev?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", updateStripProgress, { passive: true });

    // Smooth pointer drag on desktop
    let isDown = false;
    let startX = 0;
    let startLeft = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      isDown = true;
      startX = e.pageX;
      startLeft = track.scrollLeft;
    });
    window.addEventListener("pointerup", () => {
      isDown = false;
    });
    track.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      track.scrollLeft = startLeft - (e.pageX - startX) * 1.15;
    });
  }

  function renderPolymerAtlas() {
    const rail = document.getElementById("polymer-rail");
    const panel = document.getElementById("polymer-panel");
    if (!rail || !panel) return;

    rail.innerHTML = PLART_DATA.polymers
      .map(
        (poly) => `
      <button type="button" class="polymer-tab" role="tab" id="tab-${poly.id}" aria-selected="${state.activePolymer === poly.id}" data-polymer="${poly.id}">
        <span class="polymer-tab__year">${poly.year}</span>
        <span class="polymer-tab__name">${loc(poly, "name")}</span>
      </button>`
      )
      .join("");

    const cur = PLART_DATA.polymers.find((p) => p.id === state.activePolymer) || PLART_DATA.polymers[0];
    const lblPieces = state.lang === "it" ? "Manufatti in collezione" : "Artifacts in collection";
    const lblCons = state.lang === "it" ? "Conservazione in laboratorio" : "Lab conservation note";

    panel.innerHTML = `
      <div>
        <span class="polymer-panel__formula">${cur.formula}</span>
        <h4 class="polymer-panel__title">${loc(cur, "name")} (${cur.year})</h4>
        <p class="polymer-panel__origin">${loc(cur, "origin")}</p>
        <p class="polymer-panel__desc">${loc(cur, "desc")}</p>
      </div>
      <div class="polymer-specs">
        <div>
          <span class="polymer-spec-label">${lblPieces}</span>
          <span class="polymer-spec-val">${loc(cur, "pieces")}</span>
        </div>
        <div>
          <span class="polymer-spec-label">${lblCons}</span>
          <span class="polymer-spec-val">${loc(cur, "conservation")}</span>
        </div>
      </div>`;
  }

  function renderWorks() {
    const filtersEl = document.getElementById("works-filters");
    const grid = document.getElementById("works-grid");
    if (!filtersEl || !grid) return;

    const filters = t("collection.filters");
    filtersEl.innerHTML = Object.entries(filters)
      .map(
        ([key, label]) => `
      <button type="button" class="filter-btn" data-works-filter="${key}" aria-pressed="${state.worksFilter === key}">${label}</button>`
      )
      .join("");

    const list = PLART_DATA.artworks.filter(
      (w) => state.worksFilter === "all" || w.category === state.worksFilter
    );

    grid.innerHTML = list
      .map(
        (work) => `
      <article class="work-card">
        <div class="work-card__media ${work.studio ? "work-card__media--studio" : ""}">
          <img src="${work.image}" alt="${loc(work, "alt")}" loading="lazy">
          <span class="work-card__inv">${work.inv}</span>
        </div>
        <div class="work-card__body">
          <span class="work-card__year">${work.year} · ${loc(work, "room")}</span>
          <h4 class="work-card__title">${loc(work, "title")}</h4>
          <p class="work-card__author">${work.author}</p>
          <p class="work-card__material">${loc(work, "material")}</p>
          <div class="work-card__action">
            <button type="button" class="btn btn--ghost" data-open-work="${work.id}">
              <span>${t("collection.openWork")}</span>
              <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10H16M11 5L16 10L11 15"/></svg>
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* ==========================================================================
     7. VISITA: HOURS, CALCULATOR, SEDI NAPOLI & TORINO, DIGITAL GUIDE & FAQ
     ========================================================================== */
  function renderVisitSection() {
    const isIt = state.lang === "it";

    const hoursTable = document.getElementById("hours-table");
    if (hoursTable) {
      hoursTable.innerHTML = `
        <tbody>
          <tr><th>${isIt ? "Martedì – Venerdì" : "Tuesday – Friday"}</th><td>10:30 – 13:30 · 15:00 – 18:00</td></tr>
          <tr><th>${isIt ? "Sabato" : "Saturday"}</th><td>10:30 – 13:30</td></tr>
          <tr><th>${isIt ? "Domenica e Lunedì" : "Sunday & Monday"}</th><td>${isIt ? "Chiuso" : "Closed"}</td></tr>
        </tbody>`;
    }

    const hoursNote = document.getElementById("hours-note");
    if (hoursNote) {
      hoursNote.textContent = isIt
        ? "Ultimo ingresso consentito 45 minuti prima della chiusura. Prenotazione raccomandata solo per gruppi superiori a 10 persone (Tel. +39 081 195 65 703)."
        : "Last admission 45 minutes before closing. Advance reservation recommended only for groups of more than 10 visitors (Tel. +39 081 195 65 703).";
    }

    const tariffSummary = document.getElementById("tariff-summary");
    if (tariffSummary) {
      tariffSummary.innerHTML = `
        <div class="tariff-pill">
          <span class="tariff-pill__price">€ 8</span>
          <span class="tariff-pill__label">${isIt ? "Collezione Permanente" : "Permanent Collection"}</span>
        </div>
        <div class="tariff-pill">
          <span class="tariff-pill__price">€ 8</span>
          <span class="tariff-pill__label">Plart Vision</span>
        </div>
        <div class="tariff-pill tariff-pill--highlight">
          <span class="tariff-pill__price">€ 10</span>
          <span class="tariff-pill__label">${isIt ? "Cumulativo completo" : "Full combined ticket"}</span>
        </div>`;
    }

    const routeEl = document.getElementById("calc-route");
    const tierEl = document.getElementById("calc-tier");
    const convEl = document.getElementById("calc-conv");

    if (routeEl && tierEl && convEl) {
      const prevRoute = routeEl.value || "combo";
      const prevTier = tierEl.value || "adult";
      const prevConv = convEl.value || "none";

      routeEl.innerHTML = `
        <option value="combo">${isIt ? "Collezione Permanente + Plart Vision (€10)" : "Permanent Collection + Plart Vision (€10)"}</option>
        <option value="collection">${isIt ? "Solo Collezione Permanente (€8)" : "Permanent Collection only (€8)"}</option>
        <option value="vision">${isIt ? "Solo Plart Vision (€8)" : "Plart Vision only (€8)"}</option>`;
      tierEl.innerHTML = `
        <option value="adult">${isIt ? "Intero" : "Standard Adult"}</option>
        <option value="student">${isIt ? "Studenti fino a 25 anni (€6)" : "Students up to age 25 (€6)"}</option>
        <option value="senior">${isIt ? "Over 65 (€8)" : "Seniors 65+ (€8)"}</option>
        <option value="group">${isIt ? "Gruppi adulti min. 5 (€8/cad.)" : "Adult groups 5+ (€8 each)"}</option>
        <option value="free">${isIt ? "Gratuito (0–5 anni, docenti, disabilità + accomp.)" : "Free (0–5 yrs, teachers, disability + companion)"}</option>`;
      convEl.innerHTML = `
        <option value="none">${isIt ? "Nessuna convenzione" : "No membership discount"}</option>
        <option value="fai">FAI — Fondo per l'Ambiente Italiano (-40%)</option>
        <option value="artsupp">Artsupp (-40%)</option>
        <option value="tci">Touring Club Italiano (-20%)</option>
        <option value="artecard_free">${isIt ? "Campania Artecard (Codice 01 — Gratuito)" : "Campania Artecard (Code 01 — Free)"}</option>
        <option value="artecard_50">${isIt ? "Campania Artecard (Codice 03 — -50%)" : "Campania Artecard (Code 03 — -50%)"}</option>`;

      routeEl.value = prevRoute;
      tierEl.value = prevTier;
      convEl.value = prevConv;
      computeTickets();
    }

    // Both Napoli AND Torino venues with exact transit & Google Maps links!
    const transitEl = document.getElementById("transit-list");
    if (transitEl) {
      transitEl.innerHTML = `
        <div class="transit-item transit-item--city">
          <span class="transit-item__city-tag">NAPOLI · ${isIt ? "Sede Museale & Plart Vision" : "Main Museum & Plart Vision"}</span>
          <div class="transit-item__title">Via Giuseppe Martucci 48, 80121 Napoli (Chiaia)</div>
          <p class="transit-item__desc">
            <strong>Metro Linea 2:</strong> ${isIt ? "Piazza Amedeo (4 min a piedi)." : "Piazza Amedeo (4 min walk)."}<br>
            <strong>Funicolare di Chiaia &amp; Bus:</strong> ${isIt ? "Parco Margherita · Linee ANM 128 e C27." : "Parco Margherita · ANM Lines 128 & C27."}<br>
            <strong>${isIt ? "Parcheggi:" : "Parking:"}</strong> Garage Martucci (Via Martucci 35), Via Vittoria Colonna 21, Via del Parco Margherita 31, Via San Pasquale 70.
          </p>
          <div style="margin-top:0.85rem;">
            <a class="btn btn--outline" style="min-height:38px;padding:0.5rem 1rem;" href="https://maps.google.com/?q=Via+Giuseppe+Martucci+48+Napoli" target="_blank" rel="noopener noreferrer">
              <span>${isIt ? "Mappa sede Napoli" : "Naples map"}</span>
              <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 15L15 5M7 5H15V13"/></svg>
            </a>
          </div>
        </div>

        <div class="transit-item transit-item--city">
          <span class="transit-item__city-tag transit-item__city-tag--orange">TORINO · Plartwo</span>
          <div class="transit-item__title">Via Francesco Cigna 112, 10155 Torino (Barriera di Milano)</div>
          <p class="transit-item__desc">
            ${isIt
              ? "Polo di rigenerazione culturale di 3.000 mq progettato dall'arch. Alex Cepernich, nel distretto contemporaneo adiacente al Museo Ettore Fico e ai Docks Dora."
              : "3,000 sqm cultural regeneration hub designed by architect Alex Cepernich inside the contemporary district beside Museo Ettore Fico and Docks Dora."}<br>
            <strong>${isIt ? "Trasporti GTT:" : "GTT Transit:"}</strong> ${isIt ? "Tram 4 · Bus 11, 51, 77 · Stazione Torino Dora / Porta Susa." : "Tram 4 · Bus 11, 51, 77 · Torino Dora / Porta Susa station."}
          </p>
          <div style="margin-top:0.85rem;display:flex;gap:0.65rem;flex-wrap:wrap;">
            <a class="btn btn--outline" style="min-height:38px;padding:0.5rem 1rem;" href="https://maps.google.com/?q=Via+Francesco+Cigna+112+Torino" target="_blank" rel="noopener noreferrer">
              <span>${isIt ? "Mappa sede Torino" : "Turin map"}</span>
              <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 15L15 5M7 5H15V13"/></svg>
            </a>
            <a class="btn btn--ghost" href="#fondazione" data-jump-tab="torino">${isIt ? "Scopri Plartwo Torino" : "Explore Plartwo Turin"}</a>
          </div>
        </div>`;
    }

    const guideEl = document.getElementById("digital-guide-stops");
    if (guideEl) {
      guideEl.innerHTML = PLART_DATA.digitalGuide
        .map(
          (s) => `
        <div class="guide-stop">
          <span class="guide-stop__num">${s.stop}</span>
          <div>
            <div class="guide-stop__title">${loc(s, "room")}</div>
            <p class="guide-stop__desc">${loc(s, "desc")}</p>
          </div>
          <span class="guide-stop__dur">${s.duration}</span>
        </div>`
        )
        .join("");
    }

    const faqEl = document.getElementById("faq-list");
    if (faqEl) {
      faqEl.innerHTML = PLART_DATA.faqs
        .map((f, idx) => {
          const isOpen = state.openFaq === idx;
          return `
          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="${isOpen}" data-faq-idx="${idx}">
              <span>${loc(f, "q")}</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 4V16M4 10H16"/></svg>
            </button>
            ${isOpen ? `<div class="faq-answer">${loc(f, "a")}</div>` : ""}
          </div>`;
        })
        .join("");
    }
  }

  function computeTickets() {
    const route = document.getElementById("calc-route")?.value || "combo";
    const tier = document.getElementById("calc-tier")?.value || "adult";
    const conv = document.getElementById("calc-conv")?.value || "none";
    const qtyInput = document.getElementById("calc-qty");
    const qty = Math.max(1, Math.min(50, Number(qtyInput?.value || 1)));

    let unit = route === "combo" ? 10 : 8;
    if (tier === "student") unit = 6;
    if (tier === "senior") unit = 8;
    if (tier === "group") unit = 8;
    if (tier === "free") unit = 0;

    let discountLabel = "";
    if (unit > 0) {
      if (conv === "fai" || conv === "artsupp") {
        unit = unit * 0.6;
        discountLabel = "-40%";
      } else if (conv === "tci") {
        unit = unit * 0.8;
        discountLabel = "-20%";
      } else if (conv === "artecard_free") {
        unit = 0;
        discountLabel = "Artecard 01";
      } else if (conv === "artecard_50") {
        unit = unit * 0.5;
        discountLabel = "Artecard -50%";
      }
    }

    const total = unit * qty;
    const totalEl = document.getElementById("calc-total");
    const breakEl = document.getElementById("calc-breakdown");
    if (totalEl) totalEl.textContent = euro(total);
    if (breakEl) {
      const perPerson = state.lang === "it" ? "a persona" : "per person";
      const extra = discountLabel ? ` · ${discountLabel}` : "";
      const groupWarn =
        qty > 10
          ? state.lang === "it"
            ? " · Prenotazione consigliata (>10)"
            : " · Reservation advised (>10)"
          : "";
      breakEl.textContent = `${qty} × ${euro(unit)} ${perPerson}${extra}${groupWarn}`;
    }
  }

  /* ==========================================================================
     8. DIDATTICA — 50/50 EQUAL-HEIGHT SPLIT + 4 UNIQUE TAB PHOTOS
     ========================================================================== */
  function renderEducation() {
    const tabsEl = document.getElementById("edu-tabs");
    const panelEl = document.getElementById("edu-panel");
    if (!tabsEl || !panelEl) return;

    const tabs = t("education.tabs");
    tabsEl.innerHTML = Object.entries(tabs)
      .map(
        ([key, label]) => `
      <button type="button" class="filter-btn" role="tab" aria-selected="${state.activeEduTab === key}" data-edu-tab="${key}">${label}</button>`
      )
      .join("");

    const track = PLART_DATA.educationTracks[state.activeEduTab];
    const items = state.lang === "it" ? track.itemsIt : track.itemsEn;

    panelEl.innerHTML = `
      <div class="edu-lead-panel">
        <div class="edu-lead-media">
          <img src="${track.image}" alt="${loc(track, "alt")}" loading="lazy">
        </div>
        <h3>${loc(track, "title")}</h3>
        <p>${loc(track, "lead")}</p>
        <button type="button" class="btn btn--primary" data-open-inquiry="booking">${t("education.ctaBook")}</button>
      </div>
      <div class="edu-items">
        ${items
          .map(
            (item) => `
          <div class="edu-item">
            <h4 class="edu-item__name">${item.name}</h4>
            <p class="edu-item__detail">${item.detail}</p>
          </div>`
          )
          .join("")}
      </div>`;
  }

  /* ==========================================================================
     9. CENTRO DI RICERCA — 4-PHASE CONSERVATION PROTOCOL
     ========================================================================== */
  function renderResearch() {
    const protoEl = document.getElementById("protocol-list");
    if (!protoEl) return;
    protoEl.innerHTML = PLART_DATA.protocolSteps
      .map(
        (s) => `
      <div class="protocol-item">
        <span class="protocol-item__step">${s.step}</span>
        <div>
          <h4 class="protocol-item__title">${loc(s, "title")}</h4>
          <p class="protocol-item__desc">${loc(s, "desc")}</p>
        </div>
      </div>`
      )
      .join("");
  }

  /* ==========================================================================
     10. LA FONDAZIONE: NAPOLI, TORINO, CDA, COMITATO & RETE SCIENTIFICA
     ========================================================================== */
  function renderFoundation() {
    const tabsEl = document.getElementById("foundation-tabs");
    const panelEl = document.getElementById("foundation-panel");
    if (!tabsEl || !panelEl) return;

    const tabs = t("foundation.tabs");
    tabsEl.innerHTML = Object.entries(tabs)
      .map(
        ([key, label]) => `
      <button type="button" class="filter-btn" role="tab" aria-selected="${state.activeFoundationTab === key}" data-foundation-tab="${key}">${label}</button>`
      )
      .join("");

    const isIt = state.lang === "it";

    if (state.activeFoundationTab === "spazi") {
      panelEl.innerHTML = `
        <div class="venue-spread">
          <div class="venue-left">
            <div class="venue-media">
              <img src="assets/images/venue-napoli.jpg" alt="${isIt ? "Spazi espositivi e sala voltata di Fondazione Plart in Via Giuseppe Martucci 48, Napoli" : "Exhibition halls of Fondazione Plart at Via Giuseppe Martucci 48, Naples"}" loading="lazy">
            </div>
            <div class="venue-specs">
              <div class="venue-spec">
                <span class="venue-spec__val">1.000 mq</span>
                <span class="venue-spec__lbl">${isIt ? "Spazi ipogei fine '800" : "Late-19th-c. vaulted spaces"}</span>
              </div>
              <div class="venue-spec">
                <span class="venue-spec__val">100 posti</span>
                <span class="venue-spec__lbl">${isIt ? "Sala conferenze attrezzata" : "Equipped auditorium"}</span>
              </div>
              <div class="venue-spec">
                <span class="venue-spec__val">Chiaia</span>
                <span class="venue-spec__lbl">Via G. Martucci 48, Napoli</span>
              </div>
            </div>
          </div>
          <div class="venue-copy">
            <h3>${isIt ? "Sede di Napoli — Ex stalle ottocentesche, oggi fucina del design" : "Naples Venue — 19th-Century Stables Reborn as a Design Hub"}</h3>
            <p>${
              isIt
                ? "Nel cuore del quartiere Chiaia, a pochi passi da Piazza Amedeo, gli ambienti ipogei di un palazzo di fine Ottocento — ristrutturati e allestiti dall'architetto Nunzio Vitale — accolgono la collezione permanente, il centro di ricerca scientifica, la galleria immersiva Plart Vision e un'area polifunzionale per eventi."
                : "In the heart of Chiaia near Piazza Amedeo, the underground vaults of a late-19th-century building — renovated by architect Nunzio Vitale — house the permanent collection, conservation laboratory, Plart Vision multimedia gallery, and a multifunctional events wing."
            }</p>
            <p>${
              isIt
                ? "La sala conferenze, dotata di proiettore ad alta luminosità, impianto acustico professionale e cabina di regia, ospita fino a 100 persone per convegni, presentazioni aziendali, rassegne ed eventi culturali."
                : "The conference hall, equipped with high-output projection, acoustic sound system, and control booth, seats up to 100 guests for symposia, corporate launches, and cultural events."
            }</p>
            <p class="mono" style="font-size:var(--text-xs);color:var(--ink-muted);">${isIt ? "Coordinamento eventi e location:" : "Events & venue coordination:"} Roberta Avallone · r.avallone@plart.it</p>
            <button type="button" class="btn btn--primary" data-open-inquiry="space">${t("foundation.ctaSpace")}</button>
          </div>
        </div>`;
    } else if (state.activeFoundationTab === "torino") {
      panelEl.innerHTML = `
        <div class="venue-spread">
          <div class="venue-left">
            <div class="venue-media">
              <img src="assets/images/venue-torino.jpg" alt="${isIt ? "Facciata del polo Plartwo di Fondazione Plart in Via Francesco Cigna 112, Torino" : "Architectural facade of Plartwo by Fondazione Plart at Via Francesco Cigna 112, Turin"}" loading="lazy">
            </div>
            <div class="venue-specs">
              <div class="venue-spec">
                <span class="venue-spec__val">3.000 mq</span>
                <span class="venue-spec__lbl">${isIt ? "Ex edificio industriale" : "Former industrial complex"}</span>
              </div>
              <div class="venue-spec">
                <span class="venue-spec__val">Barriera</span>
                <span class="venue-spec__lbl">Via F. Cigna 112, Torino</span>
              </div>
              <div class="venue-spec">
                <span class="venue-spec__val">Cepernich</span>
                <span class="venue-spec__lbl">${isIt ? "Progetto architettonico" : "Architectural project"}</span>
              </div>
            </div>
          </div>
          <div class="venue-copy">
            <h3>Plartwo — ${isIt ? "La sede di Torino in Barriera di Milano" : "The Turin Venue in Barriera di Milano"}</h3>
            <p>${
              isIt
                ? "Accanto alla sede museale storica di Napoli, Fondazione Plart ha dato vita al polo di Torino in Via Francesco Cigna 112, nel distretto culturale di Barriera di Milano a pochi passi dal Museo Ettore Fico e dai Docks Dora."
                : "Alongside the historic Naples museum, Fondazione Plart established its Turin hub at Via Francesco Cigna 112 inside the Barriera di Milano cultural district beside Museo Ettore Fico and Docks Dora."
            }</p>
            <p>${
              isIt
                ? "Riprogettato dall'architetto Alex Cepernich in un ex stabilimento industriale di 3.000 mq, Plartwo consolida il ponte tra la Fondazione, il Politecnico di Torino e la straordinaria tradizione del Design Radicale piemontese."
                : "Redesigned by architect Alex Cepernich inside a 3,000 sqm former industrial plant, Plartwo anchors Fondazione Plart's bridge with Politecnico di Torino and Piedmont's Radical Design heritage."
            }</p>
            <a class="btn btn--outline" href="https://maps.google.com/?q=Via+Francesco+Cigna+112+Torino" target="_blank" rel="noopener noreferrer">
              <span>${isIt ? "Apri Via F. Cigna 112 su Maps" : "Open Via F. Cigna 112 on Maps"}</span>
              <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 15L15 5M7 5H15V13"/></svg>
            </a>
          </div>
        </div>`;
    } else if (state.activeFoundationTab === "cda") {
      panelEl.innerHTML = `
        <div class="gov-grid">
          ${PLART_DATA.governance.cda
            .map(
              (m) => `
            <div class="gov-cell">
              <div class="gov-cell__name">${m.name}</div>
              <div class="gov-cell__role">${loc(m, "role")}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (state.activeFoundationTab === "comitato") {
      panelEl.innerHTML = `
        <div class="gov-grid">
          ${PLART_DATA.governance.comitato
            .map(
              (m) => `
            <div class="gov-cell">
              <div class="gov-cell__name">${m.name}</div>
              <div class="gov-cell__role">${loc(m, "role")}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else {
      panelEl.innerHTML = `
        <div class="network-grid">
          ${PLART_DATA.network
            .map(
              (n) => `
            <div class="network-row">
              <span class="network-row__name">${n.name}</span>
              <span class="network-row__role">${loc(n, "role")}</span>
            </div>`
            )
            .join("")}
        </div>`;
    }
  }

  /* ==========================================================================
     11. FOOTER STAFF CONTACTS
     ========================================================================== */
  function renderFooterStaff() {
    const ul = document.getElementById("footer-staff-list");
    if (!ul) return;
    ul.innerHTML = PLART_DATA.governance.staff
      .map(
        (s) => `
      <li>
        <strong style="color:var(--ink-on-dark);">${s.name}</strong> — ${loc(s, "role")}<br>
        <a href="mailto:${s.email}">${s.email}</a>
      </li>`
      )
      .join("");
  }

  /* ==========================================================================
     12. ACCESSIBLE <dialog> MODALS (Exhibitions, Artworks, Press/Legal, Search)
     ========================================================================== */
  function openExhibitionModal(id) {
    const ex = PLART_DATA.exhibitions.find((e) => e.id === id);
    const dlg = document.getElementById("detail-dialog");
    const titleEl = document.getElementById("detail-dialog-title");
    const bodyEl = document.getElementById("detail-dialog-body");
    if (!ex || !dlg || !bodyEl) return;

    titleEl.textContent = loc(ex, "status");
    bodyEl.innerHTML = `
      <div class="detail-modal-grid">
        <div class="detail-modal-img">
          <img src="${ex.image}" alt="${loc(ex, "alt")}">
        </div>
        <div>
          <span class="mono" style="font-size:var(--text-xs);color:var(--plart-orange-ink);">${loc(ex, "date")}</span>
          <h3 style="font-size:var(--text-h3);font-weight:800;margin:0.35rem 0 0.85rem;">${loc(ex, "title")}</h3>
          <p style="color:var(--ink-secondary);line-height:1.6;">${loc(ex, "summary")}</p>
          <dl class="detail-meta-list">
            <div><dt>${t("program.curatorLabel")}</dt><dd>${ex.curator}</dd></div>
            <div><dt>${t("program.venueLabel")}</dt><dd>${ex.venue}</dd></div>
            <div><dt>${t("program.partnersLabel")}</dt><dd>${ex.partners}</dd></div>
          </dl>
        </div>
      </div>`;
    dlg.showModal();
  }

  function openWorkModal(id) {
    const work = PLART_DATA.artworks.find((w) => w.id === id);
    const dlg = document.getElementById("detail-dialog");
    const titleEl = document.getElementById("detail-dialog-title");
    const bodyEl = document.getElementById("detail-dialog-body");
    if (!work || !dlg || !bodyEl) return;

    const isIt = state.lang === "it";
    titleEl.textContent = `${work.inv} · ${loc(work, "room")}`;
    bodyEl.innerHTML = `
      <div class="detail-modal-grid">
        <div class="detail-modal-img" style="${work.studio ? "background:#FFFFFF;" : ""}">
          <img src="${work.image}" alt="${loc(work, "alt")}" style="${work.studio ? "object-fit:contain;padding:1rem;" : ""}">
        </div>
        <div>
          <span class="mono" style="font-size:var(--text-xs);color:var(--plart-orange-ink);">${work.year}</span>
          <h3 style="font-size:var(--text-h3);font-weight:800;margin:0.35rem 0 0.45rem;">${loc(work, "title")}</h3>
          <p style="font-weight:700;margin-bottom:0.85rem;">${work.author}</p>
          <p style="color:var(--ink-secondary);line-height:1.6;">${loc(work, "desc")}</p>
          <dl class="detail-meta-list">
            <div><dt>${isIt ? "Materiale e tecnica" : "Material & technique"}</dt><dd>${loc(work, "material")}</dd></div>
            <div><dt>${isIt ? "Collocazione" : "Gallery location"}</dt><dd>${loc(work, "room")} — Via G. Martucci 48, Napoli</dd></div>
            <div><dt>${isIt ? "Codice inventario" : "Inventory code"}</dt><dd class="mono">${work.inv}</dd></div>
          </dl>
        </div>
      </div>`;
    dlg.showModal();
  }

  function openInfoModal(kind) {
    const dlg = document.getElementById("detail-dialog");
    const titleEl = document.getElementById("detail-dialog-title");
    const bodyEl = document.getElementById("detail-dialog-body");
    if (!dlg || !bodyEl) return;

    const isIt = state.lang === "it";
    if (kind === "press") {
      titleEl.textContent = isIt ? "Area Stampa & Press Kit" : "Press Area & Media Kit";
      bodyEl.innerHTML = `
        <p style="margin-bottom:1rem;color:var(--ink-secondary);">${
          isIt
            ? "L'Ufficio Stampa di Fondazione Plart mette a disposizione di giornalisti, critici e testate cartelle stampa aggiornate 2024–2026, immagini ad alta risoluzione della collezione permanente e accrediti per inaugurazioni."
            : "Fondazione Plart's Press Office provides journalists and editors with updated 2024–2026 press kits, high-resolution images of the permanent collection, and preview accreditations."
        }</p>
        <dl class="detail-meta-list" style="margin-top:0;border-top:0;padding-top:0;">
          <div><dt>${isIt ? "Ufficio Stampa" : "Press Office"}</dt><dd><a href="mailto:ufficiostampa@plart.it">ufficiostampa@plart.it</a> · +39 081 195 65 703</dd></div>
          <div><dt>${isIt ? "Comunicazione e Valorizzazione" : "Communications"}</dt><dd>Anna Petrazzuolo — <a href="mailto:a.petrazzuolo@plart.it">a.petrazzuolo@plart.it</a></dd></div>
          <div><dt>${isIt ? "Cartelle stampa recenti" : "Recent press dossiers"}</dt><dd>BEFORE (18° Anniversario 2026) · METAMORPHOSIS (2026) · RI…VITA (2026) · A.I. DESIGN (2024–2025) · Restauro «Crown Jewels» di Tony Cragg (2024)</dd></div>
        </dl>`;
    } else if (kind === "regulation") {
      titleEl.textContent = isIt ? "Regolamento di visita" : "Visitor Guidelines";
      bodyEl.innerHTML = `
        <ul style="display:grid;gap:0.75rem;padding-left:1.2rem;color:var(--ink-secondary);">
          <li>${isIt ? "L'ultimo accesso è consentito 45 minuti prima della chiusura delle sale." : "Last entry is permitted 45 minutes before closing."}</li>
          <li>${isIt ? "Le opere in polimero storico sono estremamente delicate: non toccare i manufatti esposti né appoggiarsi alle teche." : "Historical polymer artworks are fragile: please do not touch displayed works or lean against vitrines."}</li>
          <li>${isIt ? "Fotografie senza flash consentite per uso personale non commerciale." : "Non-flash photography is permitted for personal, non-commercial use."}</li>
          <li>${isIt ? "Gruppi superiori a 10 persone e scolaresche devono prenotare anticipatamente scrivendo a info@plart.it." : "Groups over 10 visitors and school classes require advance booking via info@plart.it."}</li>
        </ul>`;
    } else {
      titleEl.textContent = isIt ? "Privacy e Cookie Policy" : "Privacy & Cookie Policy";
      bodyEl.innerHTML = `
        <p style="color:var(--ink-secondary);line-height:1.62;">${
          isIt
            ? "Fondazione Plart (Via Giuseppe Martucci 48, 80121 Napoli · Via Francesco Cigna 112, 10155 Torino — info@plart.it) tratta i dati personali nel rispetto del Regolamento UE 2016/679 (GDPR). Questa proposta non utilizza cookie di profilazione né tracciamento pubblicitario di terze parti."
            : "Fondazione Plart (Via Giuseppe Martucci 48, 80121 Naples · Via Francesco Cigna 112, 10155 Turin — info@plart.it) processes personal data in accordance with EU Regulation 2016/679 (GDPR). This showcase uses no advertising trackers or third-party profiling cookies."
        }</p>`;
    }
    dlg.showModal();
  }

  function openSearchDialog() {
    const dlg = document.getElementById("search-dialog");
    const input = document.getElementById("global-search-input");
    if (!dlg || !input) return;
    input.placeholder = t("search.placeholder");
    input.value = "";
    renderSearchResults("");
    dlg.showModal();
    input.focus();
  }

  function renderSearchResults(rawQuery) {
    const container = document.getElementById("search-results");
    if (!container) return;
    const q = rawQuery.trim().toLowerCase();

    if (!q) {
      container.innerHTML = `<p style="padding:1rem 0;font-size:var(--text-xs);color:var(--ink-muted);">${t("search.empty")}</p>`;
      return;
    }

    const hits = [];
    PLART_DATA.exhibitions.forEach((ex) => {
      const hay = `${ex.titleIt} ${ex.titleEn} ${ex.curator} ${ex.summaryIt} ${ex.summaryEn} ${ex.year}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: state.lang === "it" ? "Programma" : "Program",
          title: loc(ex, "title"),
          action: () => openExhibitionModal(ex.id)
        });
      }
    });

    PLART_DATA.artworks.forEach((w) => {
      const hay = `${w.titleIt} ${w.titleEn} ${w.author} ${w.materialIt} ${w.materialEn} ${w.descIt} ${w.descEn}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: state.lang === "it" ? "Collezione" : "Collection",
          title: `${loc(w, "title")} — ${w.author}`,
          action: () => openWorkModal(w.id)
        });
      }
    });

    PLART_DATA.polymers.forEach((p) => {
      const hay = `${p.nameIt} ${p.nameEn} ${p.formula} ${p.descIt} ${p.descEn} ${p.piecesIt}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: state.lang === "it" ? "Polimero" : "Polymer",
          title: `${loc(p, "name")} (${p.year})`,
          action: () => {
            state.activePolymer = p.id;
            renderPolymerAtlas();
            scrollToAnchor("#atlante");
          }
        });
      }
    });

    if ("torino plartwo cigna barriera cepernich".includes(q) || q.includes("torino")) {
      hits.push({
        type: state.lang === "it" ? "Sede" : "Venue",
        title: state.lang === "it" ? "Sede di Torino — Plartwo (Via F. Cigna 112)" : "Turin Venue — Plartwo (Via F. Cigna 112)",
        action: () => scrollToAnchor("#fondazione", "torino")
      });
    }

    PLART_DATA.faqs.forEach((f, idx) => {
      const hay = `${f.qIt} ${f.qEn} ${f.aIt} ${f.aEn}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: "FAQ / Visita",
          title: loc(f, "q"),
          action: () => {
            state.openFaq = idx;
            renderVisitSection();
            scrollToAnchor("#visita");
          }
        });
      }
    });

    if (!hits.length) {
      container.innerHTML = `<p style="padding:1rem 0;font-size:var(--text-xs);color:var(--ink-muted);">${t("search.noResults")}</p>`;
      return;
    }

    container.innerHTML = hits
      .slice(0, 8)
      .map(
        (hit, i) => `
      <button type="button" class="search-result-item" data-search-hit="${i}">
        <span style="font-family:var(--font-display);font-weight:700;">${hit.title}</span>
        <span class="search-result-item__type">${hit.type}</span>
      </button>`
      )
      .join("");

    container.querySelectorAll("[data-search-hit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.searchHit);
        document.getElementById("search-dialog")?.close();
        hits[idx]?.action();
      });
    });
  }

  function openInquiryModal(type) {
    const dlg = document.getElementById("inquiry-dialog");
    const titleEl = document.getElementById("inquiry-dialog-title");
    const typeInput = document.getElementById("inquiry-type");
    const fb = document.getElementById("inq-feedback");
    if (!dlg) return;
    if (typeInput) typeInput.value = type;
    if (titleEl) {
      titleEl.textContent = type === "space" ? t("forms.spaceTitle") : t("forms.bookingTitle");
    }
    if (fb) {
      fb.textContent = "";
      fb.className = "form-feedback";
    }
    dlg.showModal();
  }

  /* ==========================================================================
     13. FULL TRANSLATION & RE-RENDER
     ========================================================================== */
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title =
      state.lang === "it"
        ? "Fondazione Plart — Museo della Plastica, Design e Arte Contemporanea · Napoli & Torino"
        : "Fondazione Plart — Plastics, Design & Contemporary Art Museum · Naples & Turin";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string" && val) {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });

    updateLiveMuseumStatus();
    renderDropdowns();
    renderHeroStrip();
    renderProgram();
    renderVisionChapters();
    renderRecognitions();
    renderVisualStrip();
    renderPolymerAtlas();
    renderWorks();
    renderVisitSection();
    renderEducation();
    renderResearch();
    renderFoundation();
    renderFooterStaff();
  }

  /* ==========================================================================
     14. EVENT DELEGATION & FORMS
     ========================================================================== */
  function bindEvents() {
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        if (next && next !== state.lang) {
          state.lang = next;
          applyTranslations();
        }
      });
    });

    document.addEventListener("click", (e) => {
      const progBtn = e.target.closest("[data-program-filter]");
      if (progBtn) {
        state.programFilter = progBtn.dataset.programFilter;
        renderProgram();
        return;
      }

      const workFilterBtn = e.target.closest("[data-works-filter]");
      if (workFilterBtn) {
        state.worksFilter = workFilterBtn.dataset.worksFilter;
        renderWorks();
        return;
      }

      const polyBtn = e.target.closest("[data-polymer]");
      if (polyBtn) {
        state.activePolymer = polyBtn.dataset.polymer;
        renderPolymerAtlas();
        return;
      }

      const exBtn = e.target.closest("[data-open-exhibition]");
      if (exBtn) {
        openExhibitionModal(exBtn.dataset.openExhibition);
        return;
      }

      const wkBtn = e.target.closest("[data-open-work]");
      if (wkBtn) {
        openWorkModal(wkBtn.dataset.openWork);
        return;
      }

      const visBtn = e.target.closest("[data-vision-ch]");
      if (visBtn) {
        state.activeVisionChapter = visBtn.dataset.visionCh;
        renderVisionChapters();
        return;
      }

      const eduBtn = e.target.closest("[data-edu-tab]");
      if (eduBtn) {
        state.activeEduTab = eduBtn.dataset.eduTab;
        renderEducation();
        return;
      }

      const fndBtn = e.target.closest("[data-foundation-tab]");
      if (fndBtn) {
        state.activeFoundationTab = fndBtn.dataset.foundationTab;
        renderFoundation();
        return;
      }

      const faqBtn = e.target.closest("[data-faq-idx]");
      if (faqBtn) {
        const idx = Number(faqBtn.dataset.faqIdx);
        state.openFaq = state.openFaq === idx ? -1 : idx;
        renderVisitSection();
        return;
      }

      const inqBtn = e.target.closest("[data-open-inquiry]");
      if (inqBtn) {
        openInquiryModal(inqBtn.dataset.openInquiry);
        return;
      }

      const infoBtn = e.target.closest("[data-open-info]");
      if (infoBtn) {
        openInfoModal(infoBtn.dataset.openInfo);
        return;
      }

      const closeBtn = e.target.closest("[data-close-dialog]");
      if (closeBtn) {
        closeBtn.closest("dialog")?.close();
        return;
      }
    });

    document.querySelectorAll("dialog.plart-dialog").forEach((dlg) => {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
    });

    document.getElementById("open-search")?.addEventListener("click", openSearchDialog);
    document.getElementById("global-search-input")?.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    ["calc-route", "calc-tier", "calc-conv", "calc-qty"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", computeTickets);
      document.getElementById(id)?.addEventListener("change", computeTickets);
    });

    const nlForm = document.getElementById("newsletter-form");
    nlForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("nl-email");
      const privacy = document.getElementById("nl-privacy");
      const fb = document.getElementById("nl-feedback");
      if (!email || !privacy || !fb) return;

      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!validEmail) {
        fb.textContent = t("newsletter.errEmail");
        fb.className = "form-feedback is-error";
        email.focus();
        return;
      }
      if (!privacy.checked) {
        fb.textContent = t("newsletter.errPrivacy");
        fb.className = "form-feedback is-error";
        privacy.focus();
        return;
      }
      fb.textContent = t("newsletter.success");
      fb.className = "form-feedback is-success";
      nlForm.reset();
    });

    const inqForm = document.getElementById("inquiry-form");
    inqForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inq-name");
      const email = document.getElementById("inq-email");
      const notes = document.getElementById("inq-notes");
      const fb = document.getElementById("inq-feedback");
      if (!name || !email || !notes || !fb) return;

      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!name.value.trim() || !validEmail || !notes.value.trim()) {
        fb.textContent = t("forms.errRequired");
        fb.className = "form-feedback is-error";
        if (!name.value.trim()) name.focus();
        else if (!validEmail) email.focus();
        else notes.focus();
        return;
      }

      fb.textContent = t("forms.successMsg");
      fb.className = "form-feedback is-success";
      inqForm.reset();
    });
  }

  /* ==========================================================================
     15. ORCHESTRATED MOTION (GSAP + Lenis without overriding custom anchor offset)
     ========================================================================== */
  function initMotion() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof window.gsap === "undefined") return;

    const { gsap, ScrollTrigger, Lenis } = window;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    if (typeof Lenis !== "undefined") {
      lenisInstance = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        anchors: false // Handled precisely by scrollToAnchor() with header height offset!
      });
      if (ScrollTrigger) lenisInstance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
    heroTl
      .from("[data-hero-prism]", { xPercent: 18, opacity: 0.35, duration: 1.05, stagger: 0.1 }, 0)
      .from("[data-hero-stagger]", { y: 22, opacity: 0, duration: 0.8, stagger: 0.09, clearProps: "transform,opacity" }, 0.08)
      .from("[data-hero-media]", { y: 18, scale: 0.985, opacity: 0, duration: 0.95, clearProps: "transform,opacity" }, 0.16);
  }

  /* ==========================================================================
     BOOT
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
    initHeaderInteractions();
    initVisualStripControls();
    bindEvents();
    window.addEventListener("load", initMotion);
  });
})();
