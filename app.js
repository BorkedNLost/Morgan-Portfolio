(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const PAGE_SIZE = 24;
  const state = {
    activeCategory: "all",
    visibleCount: PAGE_SIZE,
    viewerItems: [],
    viewerIndex: 0,
    lastFocused: null
  };

  const itemMap = new Map(DATA.items.map((item) => [item.id, item]));

  const els = {
    brandName: document.getElementById("brand-name"),
    brandMark: document.getElementById("brand-mark"),
    footerName: document.getElementById("footer-name"),
    footerMark: document.getElementById("footer-mark"),
    heroTitle: document.getElementById("hero-title"),
    heroBio: document.getElementById("hero-bio"),
    heroAnchors: document.getElementById("hero-anchors"),
    heroStrip: document.getElementById("hero-strip"),
    galleryTitle: document.getElementById("gallery-title"),
    galleryTotal: document.getElementById("gallery-total"),
    filters: document.getElementById("filters"),
    gallery: document.getElementById("gallery"),
    moreWrap: document.getElementById("more-wrap"),
    moreBtn: document.getElementById("more"),
    wikisTitle: document.getElementById("wikis-title"),
    wikisSubtitle: document.getElementById("wikis-subtitle"),
    wikiGrid: document.getElementById("wiki-grid"),
    projectsTitle: document.getElementById("projects-title"),
    projectsSubtitle: document.getElementById("projects-subtitle"),
    projectsProfileLink: document.getElementById("projects-profile-link"),
    projectsNote: document.getElementById("projects-note"),
    projectGrid: document.getElementById("project-grid"),
    offers: document.getElementById("offers"),
    viewer: document.getElementById("viewer"),
    viewerCount: document.getElementById("viewer-count"),
    viewerMedia: document.getElementById("viewer-media"),
    viewerTitle: document.getElementById("viewer-title"),
    viewerSub: document.getElementById("viewer-sub"),
    viewerClose: document.getElementById("viewer-close"),
    viewerPrev: document.getElementById("viewer-prev"),
    viewerNext: document.getElementById("viewer-next")
  };

  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const getFilteredItems = (categoryId) => {
    if (categoryId === "all") return DATA.items;
    if (categoryId === "wireframe") {
      return DATA.items.filter(
        (item) => item.category === "wireframe" || item.isWireframe
      );
    }
    return DATA.items.filter((item) => item.category === categoryId);
  };

  function initProfile() {
    const p = DATA.profile;
    if (p.pageTitle) document.title = p.pageTitle;
    els.brandName.textContent = p.brand;
    els.brandMark.textContent = p.mark ? ` ${p.mark}` : "";
    if (els.footerName) els.footerName.textContent = p.brand;
    if (els.footerMark) els.footerMark.textContent = p.mark ? ` ${p.mark}` : "";
    els.heroTitle.textContent = p.headline;
    els.heroBio.textContent = p.bio;
    els.galleryTitle.textContent = p.galleryHeading;
    if (els.wikisTitle && p.wikisHeading) els.wikisTitle.textContent = p.wikisHeading;
    if (els.wikisSubtitle && p.wikisSubtitle) els.wikisSubtitle.textContent = p.wikisSubtitle;
    els.projectsTitle.textContent = p.projectsHeading;
    els.projectsSubtitle.textContent = p.projectsSubtitle;
    els.projectsProfileLink.textContent = p.projectsProfileLabel;
    els.projectsProfileLink.href = p.projectsProfileUrl || "#";
    els.projectsNote.textContent = p.projectsNote;
  }

  function renderHero() {
    const anchors = DATA.heroAnchors.map((id) => itemMap.get(id)).filter(Boolean);
    const strip = DATA.heroStrip.map((id) => itemMap.get(id)).filter(Boolean);
    const sequence = [...anchors, ...strip];

    const makeMediaInner = (item, eager) => {
      const loading = eager ? 'loading="eager" decoding="sync"' : 'loading="lazy" decoding="async"';
      if (item.shaded && item.wireframe) {
        return `
          <div class="pair-grid" style="background:${escapeHtml(item.wellBg || "#3f3f3f")}">
            <img src="${escapeHtml(item.shaded)}" alt="${escapeHtml(item.categoryLabel)} shaded" ${loading}>
            <img src="${escapeHtml(item.wireframe)}" alt="${escapeHtml(item.categoryLabel)} wireframe" ${loading}>
          </div>
        `;
      }
      return `<img src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.categoryLabel)}" ${loading}>`;
    };

    const makeHeroCard = (item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-piece";
      if (item.fit) btn.dataset.fit = item.fit;
      btn.setAttribute("aria-label", `View ${item.categoryLabel}`);
      const wellStyle = item.wellBg ? ` style="background:${escapeHtml(item.wellBg)}"` : "";
      btn.innerHTML = `
        <div class="media-well"${wellStyle}>
          ${makeMediaInner(item, true)}
        </div>
      `;
      btn.addEventListener("click", () => {
        const idx = sequence.findIndex((x) => x.id === item.id);
        openViewer(sequence, idx >= 0 ? idx : 0, btn);
      });
      return btn;
    };

    els.heroAnchors.innerHTML = "";
    anchors.forEach((item) => els.heroAnchors.appendChild(makeHeroCard(item)));

    els.heroStrip.innerHTML = "";
    strip.forEach((item) => els.heroStrip.appendChild(makeHeroCard(item)));
  }

  function renderFilters() {
    els.filters.innerHTML = "";
    DATA.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.category = cat.id;
      btn.textContent = cat.label;
      btn.setAttribute("aria-pressed", String(cat.id === state.activeCategory));
      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        state.visibleCount = PAGE_SIZE;
        els.filters.querySelectorAll(".filter-btn").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.dataset.category === cat.id));
        });
        renderGallery();
      });
      els.filters.appendChild(btn);
    });
  }

  function renderGallery() {
    const filtered = getFilteredItems(state.activeCategory);
    const shown = filtered.slice(0, state.visibleCount);

    els.galleryTotal.textContent = `${shown.length} of ${filtered.length} pieces`;
    els.gallery.innerHTML = "";

    const fragment = document.createDocumentFragment();
    shown.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `art-card${item.wide ? " wide-card" : ""}`;
      card.dataset.category = item.category;
      if (item.fit) card.dataset.fit = item.fit;
      card.setAttribute("aria-label", `Open ${item.categoryLabel}`);
      const wellStyle = item.wellBg ? ` style="background:${escapeHtml(item.wellBg)}"` : "";
      const inner =
        item.shaded && item.wireframe
          ? `<div class="pair-grid" style="background:${escapeHtml(item.wellBg || "#3f3f3f")}">
              <img src="${escapeHtml(item.shaded)}" alt="${escapeHtml(item.categoryLabel)} shaded" loading="lazy" decoding="async">
              <img src="${escapeHtml(item.wireframe)}" alt="${escapeHtml(item.categoryLabel)} wireframe" loading="lazy" decoding="async">
            </div>`
          : `<img src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.categoryLabel)}" loading="lazy" decoding="async">`;
      card.innerHTML = `
        <div class="art-media"${wellStyle}>
          ${inner}
        </div>
        <span class="art-cap">
          <small>${escapeHtml(item.categoryLabel)}</small>
        </span>
      `;
      card.addEventListener("click", () => openViewer(filtered, idx, card));
      fragment.appendChild(card);
    });

    els.gallery.appendChild(fragment);
    els.moreWrap.hidden = shown.length >= filtered.length;
  }

  function renderWikis() {
    if (!els.wikiGrid || !DATA.wikis) return;
    els.wikiGrid.innerHTML = "";
    DATA.wikis.forEach((wiki) => {
      const a = document.createElement("a");
      a.className = `wiki-card${wiki.wide ? " wide-wiki" : ""}`;
      a.href = wiki.url;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.innerHTML = `
        <div class="wiki-media">
          <img src="${escapeHtml(wiki.image)}" alt="${escapeHtml(wiki.title)}" loading="lazy" decoding="async">
        </div>
        <div class="wiki-cap">
          <strong>${escapeHtml(wiki.title)}</strong>
          <span>Open wiki &rarr;</span>
        </div>
      `;
      els.wikiGrid.appendChild(a);
    });
  }

  function renderProjects() {
    els.projectGrid.innerHTML = "";
    DATA.projects.forEach((proj) => {
      const article = document.createElement("article");
      article.className = "project-card";
      const statusClass =
        proj.status && proj.status.toLowerCase() === "current" ? "current" : "former";

      article.innerHTML = `
        <div>
          <div class="project-head">
            <p class="project-role">${escapeHtml(proj.role)}</p>
            ${
              proj.status
                ? `<span class="project-status ${statusClass}">${escapeHtml(proj.status)}</span>`
                : ""
            }
          </div>
          <h3>${escapeHtml(proj.title)}</h3>
          ${proj.studio ? `<p class="project-studio">${escapeHtml(proj.studio)}</p>` : ""}
        </div>
        <div>
          <dl class="project-metrics">
            <div class="primary-metric">
              <dt>${escapeHtml(proj.primaryLabel)}</dt>
              <dd>${escapeHtml(proj.primaryValue)}</dd>
            </div>
            <div class="secondary-metric">
              <dt>${escapeHtml(proj.secondaryLabel)}</dt>
              <dd>${escapeHtml(proj.secondaryValue)}</dd>
            </div>
          </dl>
          <div class="project-links">
            ${(proj.links || [])
              .map(
                (l) =>
                  `<a href="${escapeHtml(l.url)}"${l.url && l.url !== "#" ? ' target="_blank" rel="noreferrer"' : ""}>${escapeHtml(l.label)}</a>`
              )
              .join("")}
          </div>
        </div>
      `;
      els.projectGrid.appendChild(article);
    });
  }

  function renderOffers() {
    els.offers.innerHTML = "";
    DATA.offers.forEach((offer) => {
      const box = document.createElement("article");
      box.className = `offer-card${offer.wide ? " wide-offer" : ""}`;
      box.innerHTML = `
        <h3>${escapeHtml(offer.title)}</h3>
        <ul>
          ${offer.bullets.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      `;
      els.offers.appendChild(box);
    });
  }

  function stopActiveVideo() {
    const vid = els.viewerMedia.querySelector("video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
  }

  function openViewer(items, index, triggerEl) {
    state.viewerItems = items;
    state.viewerIndex = index;
    state.lastFocused = triggerEl || document.activeElement;
    updateViewer();
    if (!els.viewer.open) els.viewer.showModal();
    els.viewerClose.focus();
  }

  function closeViewer() {
    stopActiveVideo();
    if (els.viewer.open) els.viewer.close();
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function stepViewer(delta) {
    if (!state.viewerItems.length) return;
    stopActiveVideo();
    state.viewerIndex =
      (state.viewerIndex + delta + state.viewerItems.length) % state.viewerItems.length;
    updateViewer();
  }

  function updateViewer() {
    const item = state.viewerItems[state.viewerIndex];
    if (!item) return;

    els.viewerCount.textContent = `${state.viewerIndex + 1} / ${state.viewerItems.length}`;
    els.viewerTitle.textContent = item.categoryLabel;
    els.viewerSub.innerHTML = item.url
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">Open live wiki &rarr;</a>`
      : "";
    els.viewerMedia.innerHTML = "";
    els.viewerMedia.style.background = item.wellBg || "";

    if (item.type === "video" && item.video) {
      const video = document.createElement("video");
      video.src = item.video;
      video.poster = item.full;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      els.viewerMedia.appendChild(video);
    } else if (item.shaded && item.wireframe) {
      const pair = document.createElement("div");
      pair.className = "viewer-pair";
      const s = document.createElement("img");
      s.src = item.shaded;
      s.alt = `${item.categoryLabel} shaded`;
      const w = document.createElement("img");
      w.src = item.wireframe;
      w.alt = `${item.categoryLabel} wireframe`;
      pair.appendChild(s);
      pair.appendChild(w);
      els.viewerMedia.appendChild(pair);
    } else {
      const img = document.createElement("img");
      img.src = item.full;
      img.alt = item.categoryLabel;
      els.viewerMedia.appendChild(img);
    }
  }

  els.moreBtn.addEventListener("click", () => {
    state.visibleCount += PAGE_SIZE;
    renderGallery();
  });

  els.viewerClose.addEventListener("click", closeViewer);
  els.viewerPrev.addEventListener("click", () => stepViewer(-1));
  els.viewerNext.addEventListener("click", () => stepViewer(1));
  els.viewer.addEventListener("click", (e) => {
    if (e.target === els.viewer) closeViewer();
  });
  els.viewer.addEventListener("close", () => {
    stopActiveVideo();
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!els.viewer.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepViewer(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepViewer(1);
    }
  });

  initProfile();
  renderHero();
  renderFilters();
  renderGallery();
  renderWikis();
  renderProjects();
  renderOffers();
})();
