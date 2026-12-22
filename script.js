/* ==========================================================================
   Explore Puttur — Interactive Discovery Application
   ========================================================================== */

(function () {
  "use strict";

  if (typeof PUTTUR_PLACES === "undefined" || typeof PUTTUR_TRANSPORT_INFO === "undefined") {
    console.error("Explore Puttur: data.js did not load properly.");
    return;
  }

  const state = {
    searchQuery: "",
    foodFilter: "All",
    exploreCategory: "All",
    acActiveIndex: -1,
    currentModalId: null
  };

  // DOM References
  const heroStatsEl = document.getElementById("heroStats");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  const searchInput = document.getElementById("globalSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchSubmitBtn = document.getElementById("searchSubmitBtn");
  const autocompleteList = document.getElementById("autocompleteList");
  const liveSearchResults = document.getElementById("liveSearchResults");
  const liveSearchTitle = document.getElementById("liveSearchTitle");
  const liveSearchGrid = document.getElementById("liveSearchGrid");
  const resetLiveSearchBtn = document.getElementById("resetLiveSearchBtn");

  const highlightsRow = document.getElementById("highlightsRow");
  const templesRow = document.getElementById("templesRow");
  const natureRow = document.getElementById("natureRow");
  const heritageRow = document.getElementById("heritageRow");
  const foodGrid = document.getElementById("foodGrid");
  const staysGrid = document.getElementById("staysGrid");
  const mallCinemaSpotlight = document.getElementById("mallCinemaSpotlight");
  const shoppingEntertainmentGrid = document.getElementById("shoppingEntertainmentGrid");
  const transportDisclaimer = document.getElementById("transportDisclaimer");
  const transportDetailsGrid = document.getElementById("transportDetailsGrid");
  const transportCardsGrid = document.getElementById("transportCardsGrid");
  const essentialsGrid = document.getElementById("essentialsGrid");

  const exploreAllGrid = document.getElementById("exploreAllGrid");
  const exploreEmptyState = document.getElementById("exploreEmptyState");
  const directoryCount = document.getElementById("directoryCount");
  const resetExploreBtn = document.getElementById("resetExploreBtn");

  const detailModalBackdrop = document.getElementById("detailModalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  // =========================================================================
  // Helpers
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getMapsSearchUrl(place) {
    const query = place.mapsQuery || `${place.name}, Puttur, Karnataka`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function getMapsPhotosUrl(place) {
    const query = place.mapsQuery || `${place.name}, Puttur, Karnataka`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function getExternalReviewsUrl(place) {
    return `https://www.google.com/search?q=${encodeURIComponent(`${place.name} Puttur Karnataka reviews`)}`;
  }

  function getTelHref(phoneStr) {
    if (!phoneStr) return "";
    const first = phoneStr.split("/")[0].replace(/[^+\d]/g, "");
    return first ? `tel:${first}` : "";
  }

  function renderStars(rating) {
    const num = Number(rating);
    if (!num || Number.isNaN(num)) return "";
    const full = Math.round(num);
    return "★".repeat(Math.min(5, full)) + "☆".repeat(Math.max(0, 5 - full));
  }

  // Global image fallback handler (Priority 5: "Add place photo" + camera icon + expected filename + View Photos)
  window.handleMissingPlaceImage = function (imgEl) {
    const parent = imgEl.parentElement;
    if (!parent || parent.dataset.fallbackApplied === "true") return;
    parent.dataset.fallbackApplied = "true";

    const expectedPath = imgEl.getAttribute("data-expected-image") || "images/place-photo.jpg";
    const mapsUrl = imgEl.getAttribute("data-maps-url") || "https://www.google.com/maps/search/?api=1&query=Puttur,+Karnataka";
    const placeName = imgEl.getAttribute("data-place-name") || "Puttur Place";

    parent.innerHTML = `
      <div class="photo-fallback">
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M4 8a2 2 0 0 1 2-2h2.2l1.4-2h4.8l1.4 2H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z"/>
          <circle cx="12" cy="13" r="3.5"/>
        </svg>
        <strong>Add place photo</strong>
        <code>${escapeHtml(expectedPath)}</code>
        <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-primary" onclick="event.stopPropagation()" aria-label="View photos of ${escapeHtml(placeName)} on Google Maps">
          View Photos
        </a>
      </div>
    `;
  };

  // =========================================================================
  // Search Matching
  // =========================================================================
  function matchesQuery(place, rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      place.name,
      place.categoryLabel,
      place.locality,
      place.address,
      place.summary,
      ...(place.subcategories || []),
      ...(place.foodTags || []),
      ...(place.keywords || [])
    ]
      .join(" ")
      .toLowerCase();

    // Support multi-word and prefix matches (e.g. MA -> Mahalingeshwara, DOM -> Domino's, GL -> GL One Mall / Fun Galaxy / Bharath Cinemas)
    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every((tok) => haystack.includes(tok));
  }

  function rankMatches(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];

    return PUTTUR_PLACES.filter((p) => matchesQuery(p, q)).sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aStarts = aName.startsWith(q) ? 0 : aName.includes(q) ? 1 : 2;
      const bStarts = bName.startsWith(q) ? 0 : bName.includes(q) ? 1 : 2;
      if (aStarts !== bStarts) return aStarts - bStarts;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }

  function matchesExploreCategory(place, cat) {
    if (!cat || cat === "All") return true;
    const subs = place.subcategories || [];
    const tags = place.foodTags || [];
    return subs.includes(cat) || tags.includes(cat) || place.category.toLowerCase() === cat.toLowerCase();
  }

  // =========================================================================
  // Card Template
  // =========================================================================
  function createPlaceCard(place) {
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.placeId = place.id;

    const mapsUrl = getMapsSearchUrl(place);
    const photosUrl = getMapsPhotosUrl(place);
    const galleryCount = Array.isArray(place.gallery) && place.gallery.length > 1 ? place.gallery.length : 0;
    const photoStatusLabel = place.photoType === "real" ? "Real Photo" : "Illustrated";
    const photoStatusClass = place.photoType === "real" ? "photo-status-badge real" : "photo-status-badge";

    const ratingHtml = place.rating
      ? `<span class="rating-pill" title="Verified public rating"><span class="star">★</span> ${escapeHtml(place.rating)}</span>`
      : "";

    const metaBits = [];
    if (place.locality) metaBits.push(`📍 ${escapeHtml(place.locality)}`);
    if (place.reviewCount) metaBits.push(escapeHtml(place.reviewCount));
    if (place.priceRange) metaBits.push(`💰 ${escapeHtml(place.priceRange)}`);

    const tagsToShow = (place.foodTags || place.facilities || []).slice(0, 3);
    const tagsHtml = tagsToShow.length
      ? `<div class="card-tags">${tagsToShow.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}</div>`
      : "";

    const reviewPreviewHtml =
      place.reviews && place.reviews.length
        ? `<div class="card-review-preview">“${escapeHtml(place.reviews[0].slice(0, 105))}${place.reviews[0].length > 105 ? "…" : ""}”</div>`
        : "";

    const infoRows = [];
    if (place.address) infoRows.push(`<span><strong>Address:</strong> ${escapeHtml(place.address)}</span>`);
    if (place.hours) infoRows.push(`<span><strong>Hours:</strong> ${escapeHtml(place.hours)}</span>`);
    if (place.phone) infoRows.push(`<span><strong>Phone:</strong> ${escapeHtml(place.phone)}</span>`);

    const extraBtnHtml = [];
    if (place.menuUrl) {
      extraBtnHtml.push(
        `<a class="btn-card btn-card-accent" href="${escapeHtml(place.menuUrl)}" target="_blank" rel="noopener noreferrer">View Menu</a>`
      );
    }
    if (place.showtimesUrl) {
      extraBtnHtml.push(
        `<a class="btn-card btn-card-accent" href="${escapeHtml(place.showtimesUrl)}" target="_blank" rel="noopener noreferrer">Now Showing</a>`
      );
    }
    if (place.phone) {
      extraBtnHtml.push(
        `<a class="btn-card btn-card-accent" href="${escapeHtml(getTelHref(place.phone))}">Call</a>`
      );
    }

    card.innerHTML = `
      <div class="card-media" data-action="explore" title="Click to explore ${escapeHtml(place.name)}">
        <img
          src="${escapeHtml(place.image)}"
          alt="${escapeHtml(place.name)} in Puttur, Karnataka"
          loading="lazy"
          data-expected-image="${escapeHtml(place.image)}"
          data-maps-url="${escapeHtml(photosUrl)}"
          data-place-name="${escapeHtml(place.name)}"
          onerror="handleMissingPlaceImage(this)"
        />
        <div class="media-gradient"></div>
        <div class="card-badges-top">
          <span class="cat-badge">${escapeHtml(place.categoryLabel)}</span>
          <span class="${photoStatusClass}">${photoStatusLabel}</span>
        </div>
        ${galleryCount ? `<span class="gallery-count-pill">📷 ${galleryCount} Photos</span>` : ""}
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <button type="button" class="card-title-btn" data-action="explore">
            <h3 class="card-title">${escapeHtml(place.name)}</h3>
          </button>
          ${ratingHtml}
        </div>

        ${metaBits.length ? `<div class="card-meta-line">${metaBits.map((b) => `<span>${b}</span>`).join("")}</div>` : ""}

        <p class="card-summary">${escapeHtml(place.summary)}</p>

        ${tagsHtml}

        ${reviewPreviewHtml}

        <div class="card-info-list">${infoRows.join("")}</div>

        <div class="card-actions">
          <button type="button" class="btn-card btn-card-primary" data-action="explore">Explore</button>
          <a class="btn-card" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">Directions</a>
          <a class="btn-card" href="${escapeHtml(photosUrl)}" target="_blank" rel="noopener noreferrer">View Photos</a>
          <button type="button" class="btn-card" data-action="reviews">Reviews</button>
          ${extraBtnHtml.join("")}
        </div>
      </div>
    `;

    card.querySelectorAll('[data-action="explore"]').forEach((el) => {
      el.addEventListener("click", () => openPlaceModal(place.id, false));
    });

    const reviewsBtn = card.querySelector('[data-action="reviews"]');
    if (reviewsBtn) {
      reviewsBtn.addEventListener("click", () => openPlaceModal(place.id, true));
    }

    return card;
  }

  function renderInto(container, list) {
    if (!container) return;
    container.innerHTML = "";
    const frag = document.createDocumentFragment();
    list.forEach((place) => frag.appendChild(createPlaceCard(place)));
    container.appendChild(frag);
  }

  // =========================================================================
  // Section Rendering
  // =========================================================================
  function renderHeroStats() {
    const templesCount = PUTTUR_PLACES.filter((p) => p.category === "temples").length;
    const foodCount = PUTTUR_PLACES.filter((p) => p.category === "food").length;
    const staysCount = PUTTUR_PLACES.filter((p) => p.category === "stays").length;
    const realPhotoFiles = new Set();
    PUTTUR_PLACES.forEach((p) => {
      if (p.photoType === "real") {
        realPhotoFiles.add(p.image);
        (p.gallery || []).forEach((g) => realPhotoFiles.add(g.src));
      }
    });

    heroStatsEl.innerHTML = `
      <span class="stat-pill"><strong>${PUTTUR_PLACES.length}</strong> Verified Listings</span>
      <span class="stat-pill"><strong>${foodCount}</strong> Food &amp; Cafes</span>
      <span class="stat-pill"><strong>${staysCount}</strong> Stays &amp; Lodges</span>
      <span class="stat-pill"><strong>${templesCount}</strong> Shrines &amp; Heritage</span>
      <span class="stat-pill"><strong>${realPhotoFiles.size}</strong> Real Commons Photos</span>
    `;
  }

  function renderMainSections() {
    renderInto(highlightsRow, PUTTUR_PLACES.filter((p) => p.featured));
    renderInto(templesRow, PUTTUR_PLACES.filter((p) => p.category === "temples"));
    renderInto(natureRow, PUTTUR_PLACES.filter((p) => p.category === "nature"));
    renderInto(heritageRow, PUTTUR_PLACES.filter((p) => p.category === "heritage"));
    renderFoodGrid();
    renderInto(staysGrid, PUTTUR_PLACES.filter((p) => p.category === "stays"));
    renderSpotlightAndShopping();
    renderTransportSection();
    renderInto(essentialsGrid, PUTTUR_PLACES.filter((p) => p.category === "essentials"));
    renderExploreAll();
  }

  function renderFoodGrid() {
    const allFood = PUTTUR_PLACES.filter((p) => p.category === "food");
    const filtered =
      state.foodFilter === "All"
        ? allFood
        : allFood.filter((p) => (p.foodTags || []).includes(state.foodFilter));
    renderInto(foodGrid, filtered);
  }

  function renderSpotlightAndShopping() {
    const glMall = PUTTUR_PLACES.find((p) => p.id === "gl-one-mall");
    const bharath = PUTTUR_PLACES.find((p) => p.id === "bharath-cinemas");

    if (glMall && bharath && mallCinemaSpotlight) {
      mallCinemaSpotlight.innerHTML = `
        <div class="spotlight-copy">
          <span class="eyebrow" style="color: var(--gold-light);">Flagship Retail &amp; Multiplex Hub</span>
          <h3>GL One Mall &amp; Bharath Cinemas</h3>
          <p>
            Puttur's central modern shopping and leisure destination on Pangalai Road near the KSRTC Bus Stand — featuring fashion outlets, Celebrations bakery, Fun Galaxy indoor VR &amp; gaming, and 2D/3D screenings at Bharath Cinemas (2nd Floor).
          </p>
          <div class="spotlight-meta">
            <span class="spotlight-pill">📍 Pangalai Road, Puttur 574201</span>
            <span class="spotlight-pill">🕙 Mall: 10:00 AM – 11:00 PM</span>
            <span class="spotlight-pill">★ 4.3 Mall • ★ 4.4 Cinema</span>
          </div>
          <div class="spotlight-actions">
            <button type="button" class="btn-gold" id="spotlightExploreMall">Explore GL One Mall</button>
            <a class="btn-outline-light" href="${escapeHtml(bharath.showtimesUrl)}" target="_blank" rel="noopener noreferrer">Now Showing / View Current Shows</a>
            <a class="btn-outline-light" href="${escapeHtml(getMapsPhotosUrl(glMall))}" target="_blank" rel="noopener noreferrer">View Photos</a>
          </div>
        </div>
        <div class="spotlight-visual">
          <img
            src="${escapeHtml(glMall.image)}"
            alt="GL One Mall Puttur"
            data-expected-image="${escapeHtml(glMall.image)}"
            data-maps-url="${escapeHtml(getMapsPhotosUrl(glMall))}"
            data-place-name="${escapeHtml(glMall.name)}"
            onerror="handleMissingPlaceImage(this)"
          />
        </div>
      `;

      document.getElementById("spotlightExploreMall").addEventListener("click", () => {
        openPlaceModal("gl-one-mall", false);
      });
    }

    const shopEnt = PUTTUR_PLACES.filter((p) => p.category === "shopping" || p.category === "entertainment");
    renderInto(shoppingEntertainmentGrid, shopEnt);
  }

  function renderTransportSection() {
    transportDisclaimer.textContent = `ℹ️ ${PUTTUR_TRANSPORT_INFO.disclaimer}`;

    const bus = PUTTUR_TRANSPORT_INFO.busStand;
    const rail = PUTTUR_TRANSPORT_INFO.railway;

    transportDetailsGrid.innerHTML = `
      <div class="transport-panel">
        <h3>${escapeHtml(bus.title)}</h3>
        <p class="sub">${escapeHtml(bus.subtitle)}</p>
        <div class="route-list">
          ${bus.routes
            .map(
              (r) => `
            <div class="route-item">
              <div class="route-top">
                <span>Puttur → ${escapeHtml(r.destination)}</span>
                <span class="route-badge">${escapeHtml(r.frequency)}</span>
              </div>
              <div class="route-sub">
                ${escapeHtml(r.distance)} • ${escapeHtml(r.duration)} • Via ${escapeHtml(r.via)}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        <a href="${escapeHtml(bus.officialLink)}" target="_blank" rel="noopener noreferrer" class="btn-outline-light">
          Official KSRTC Portal →
        </a>
      </div>

      <div class="transport-panel">
        <h3>${escapeHtml(rail.title)}</h3>
        <p class="sub">${escapeHtml(rail.subtitle)}</p>
        <div class="route-list">
          ${rail.trains
            .map(
              (t) => `
            <div class="route-item">
              <div class="route-top">
                <span>${escapeHtml(t.number)} — ${escapeHtml(t.name)}</span>
                <span class="route-badge">${escapeHtml(t.timing)}</span>
              </div>
              <div class="route-sub">${escapeHtml(t.route)}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <a href="${escapeHtml(rail.officialLink)}" target="_blank" rel="noopener noreferrer" class="btn-outline-light">
          Check Live NTES / Indian Railways →
        </a>
        <div class="local-transit-notes">
          <strong>Local Last-Mile Transport</strong>
          <ul>
            ${PUTTUR_TRANSPORT_INFO.localTransit.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    renderInto(transportCardsGrid, PUTTUR_PLACES.filter((p) => p.category === "transport"));
  }

  function renderExploreAll() {
    const filtered = PUTTUR_PLACES.filter(
      (p) => matchesExploreCategory(p, state.exploreCategory) && matchesQuery(p, state.searchQuery)
    );
    directoryCount.textContent = `Showing ${filtered.length} of ${PUTTUR_PLACES.length} places`;
    renderInto(exploreAllGrid, filtered);
    exploreEmptyState.hidden = filtered.length > 0;
  }

  // =========================================================================
  // Search & Autocomplete Behavior
  // =========================================================================
  function updateSearchUI(showResultsPanel) {
    const q = searchInput.value.trim();
    state.searchQuery = q;
    clearSearchBtn.hidden = q.length === 0;

    renderExploreAll();

    if (!q) {
      liveSearchResults.hidden = true;
      liveSearchGrid.innerHTML = "";
      hideAutocomplete();
      return;
    }

    const matches = rankMatches(q);

    if (showResultsPanel) {
      liveSearchResults.hidden = false;
      liveSearchTitle.textContent = matches.length
        ? `${matches.length} result${matches.length === 1 ? "" : "s"} for “${q}”`
        : `No direct matches for “${q}”`;
      if (matches.length) {
        renderInto(liveSearchGrid, matches);
      } else {
        liveSearchGrid.innerHTML = `<p style="color:var(--ink-muted);margin:0;">Try searching "Mahalingeshwara", "Domino", "GL", "Padival", "Beeramale", or "KSRTC".</p>`;
      }
    }
  }

  function renderAutocomplete(query) {
    const q = (query || "").trim();
    if (!q) {
      hideAutocomplete();
      return;
    }

    const matches = rankMatches(q).slice(0, 8);
    if (!matches.length) {
      autocompleteList.innerHTML = `<div class="autocomplete-item"><span class="ac-sub">No matching places for “${escapeHtml(q)}”</span></div>`;
      autocompleteList.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
      return;
    }

    state.acActiveIndex = -1;
    autocompleteList.innerHTML = matches
      .map(
        (m, idx) => `
      <button type="button" class="autocomplete-item" role="option" data-ac-id="${escapeHtml(m.id)}" data-ac-idx="${idx}">
        <span class="ac-left">
          <img class="ac-thumb" src="${escapeHtml(m.image)}" alt="" />
          <span>
            <div class="ac-title">${escapeHtml(m.name)}</div>
            <div class="ac-sub">${escapeHtml(m.locality || "Puttur")} • ${escapeHtml(m.address || "")}</div>
          </span>
        </span>
        <span class="ac-badge">${escapeHtml(m.categoryLabel)}</span>
      </button>
    `
      )
      .join("");

    autocompleteList.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");

    autocompleteList.querySelectorAll("[data-ac-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ac-id");
        const place = PUTTUR_PLACES.find((p) => p.id === id);
        if (place) {
          searchInput.value = place.name;
          updateSearchUI(true);
          hideAutocomplete();
          openPlaceModal(place.id, false);
        }
      });
    });
  }

  function hideAutocomplete() {
    autocompleteList.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
    state.acActiveIndex = -1;
  }

  function highlightAutocomplete(items) {
    items.forEach((el, i) => {
      el.classList.toggle("active", i === state.acActiveIndex);
    });
    if (items[state.acActiveIndex]) {
      items[state.acActiveIndex].scrollIntoView({ block: "nearest" });
    }
  }

  // =========================================================================
  // Detail Modal & Nearby Recommendations
  // =========================================================================
  function findNearbyGroups(place) {
    const others = PUTTUR_PLACES.filter((p) => p.id !== place.id);
    const sameLocScore = (item) =>
      place.locality && item.locality && item.locality.toLowerCase().includes(place.locality.toLowerCase().split("/")[0].trim())
        ? 0
        : 1;

    const pickTop = (predicate, limit = 2) =>
      others
        .filter(predicate)
        .sort((a, b) => sameLocScore(a) - sameLocScore(b) || (b.rating || 0) - (a.rating || 0))
        .slice(0, limit);

    return {
      food: pickTop((p) => p.category === "food"),
      stays: pickTop((p) => p.category === "stays"),
      attractions: pickTop((p) => p.category === "temples" || p.category === "nature" || p.category === "heritage"),
      transport: pickTop((p) => p.category === "transport")
    };
  }

  function openPlaceModal(placeId, scrollToReviews) {
    const place = PUTTUR_PLACES.find((p) => p.id === placeId);
    if (!place) return;
    state.currentModalId = placeId;

    const mapsUrl = getMapsSearchUrl(place);
    const photosUrl = getMapsPhotosUrl(place);
    const extReviewsUrl = getExternalReviewsUrl(place);

    // Distinct gallery only (never duplicate single photo)
    const hasGallery = Array.isArray(place.gallery) && place.gallery.length > 1;
    const initialCaption = hasGallery ? place.gallery[0].caption : place.summary;

    const metaBoxes = [];
    if (place.address) metaBoxes.push({ label: "Address", value: place.address });
    if (place.hours) metaBoxes.push({ label: "Opening Hours", value: place.hours });
    if (place.phone) metaBoxes.push({ label: "Phone", value: place.phone });
    if (place.priceRange) metaBoxes.push({ label: "Approximate Tariff", value: place.priceRange });
    if (place.facilities && place.facilities.length) {
      metaBoxes.push({ label: "Facilities", value: place.facilities.join(" • ") });
    }
    if (place.photoCredit) {
      metaBoxes.push({ label: "Photo Credit", value: place.photoCredit });
    }

    const nearby = findNearbyGroups(place);

    const galleryHtml = hasGallery
      ? `
      <div class="modal-gallery-strip" aria-label="Place photo gallery">
        ${place.gallery
          .map(
            (g, i) => `
          <button type="button" class="gallery-thumb-btn ${i === 0 ? "active" : ""}" data-gallery-src="${escapeHtml(g.src)}" data-gallery-caption="${escapeHtml(g.caption)}">
            <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" />
          </button>
        `
          )
          .join("")}
      </div>
    `
      : "";

    const reviewsHtml = `
      <div class="modal-section" id="modalReviewsSection">
        <div class="reviews-summary-head">
          <div>
            <h3 style="margin-bottom:0.2rem;">Verified Public Reviews</h3>
            <div class="stars-score">
              ${
                place.rating
                  ? `<span class="stars-gold" aria-hidden="true">${renderStars(place.rating)}</span>
                     <span>${escapeHtml(place.rating)} / 5</span>`
                  : `<span>Public Visitor Feedback</span>`
              }
              ${place.reviewCount ? `<span style="color:var(--ink-muted);font-weight:600;font-size:0.88rem;">(${escapeHtml(place.reviewCount)})</span>` : ""}
            </div>
            ${place.reviewSource ? `<small style="color:var(--ink-muted);">Source: ${escapeHtml(place.reviewSource)}</small>` : ""}
          </div>
          <a href="${escapeHtml(extReviewsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-primary">
            Read current reviews ↗
          </a>
        </div>
        ${
          place.reviews && place.reviews.length
            ? place.reviews.map((r) => `<div class="review-excerpt-card">“${escapeHtml(r)}”</div>`).join("")
            : `<p style="margin:0;font-size:0.88rem;color:var(--ink-muted);">Use the live review link above to read the latest visitor comments.</p>`
        }
      </div>
    `;

    const tipsHtml =
      place.visitorTips && place.visitorTips.length
        ? `
      <div class="modal-section">
        <h3>Useful Visitor Information</h3>
        <ul style="margin:0;padding-left:1.2rem;font-size:0.9rem;color:var(--ink-muted);">
          ${place.visitorTips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
      </div>
    `
        : "";

    const historyHtml = place.history
      ? `
      <div class="modal-section history-bottom">
        <h3>Heritage &amp; History</h3>
        <p style="margin:0;font-size:0.91rem;color:var(--ink-muted);">${escapeHtml(place.history)}</p>
      </div>
    `
      : "";

    const extraModalButtons = [];
    if (place.menuUrl) {
      extraModalButtons.push(`<a href="${escapeHtml(place.menuUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-accent">View Menu ↗</a>`);
    }
    if (place.showtimesUrl) {
      extraModalButtons.push(`<a href="${escapeHtml(place.showtimesUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-accent">Now Showing / View Current Shows ↗</a>`);
    }
    if (place.officialUrl) {
      extraModalButtons.push(`<a href="${escapeHtml(place.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-accent">Official Timetable Portal ↗</a>`);
    }
    if (place.phone) {
      extraModalButtons.push(`<a href="${escapeHtml(getTelHref(place.phone))}" class="btn-card btn-card-accent">Call Now</a>`);
    }

    modalBody.innerHTML = `
      <div class="modal-hero-img" id="modalHeroImgWrap" title="Click to enlarge photograph">
        <img
          id="modalMainImg"
          src="${escapeHtml(place.image)}"
          alt="${escapeHtml(place.name)}"
          data-expected-image="${escapeHtml(place.image)}"
          data-maps-url="${escapeHtml(photosUrl)}"
          data-place-name="${escapeHtml(place.name)}"
          data-caption="${escapeHtml(initialCaption)}"
          onerror="handleMissingPlaceImage(this)"
        />
      </div>

      ${galleryHtml}

      <div class="modal-inner">
        <div class="modal-header-block">
          <span class="cat-badge">${escapeHtml(place.categoryLabel)} • ${escapeHtml(place.locality || "Puttur")}</span>
          <h2 id="modalTitle">${escapeHtml(place.name)}</h2>
          <p style="margin:0;color:var(--ink-muted);font-size:0.96rem;">${escapeHtml(place.description || place.summary)}</p>
          <div class="card-actions" style="margin-top:0.85rem;padding-top:0;">
            <a href="${escapeHtml(photosUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-primary">Google Maps Photos ↗</a>
            <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card">Directions ↗</a>
            ${extraModalButtons.join("")}
          </div>
        </div>

        ${
          metaBoxes.length
            ? `<div class="modal-meta-grid">
                ${metaBoxes
                  .map(
                    (b) => `
                  <div class="meta-box">
                    <small>${escapeHtml(b.label)}</small>
                    <span>${escapeHtml(b.value)}</span>
                  </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${reviewsHtml}

        ${tipsHtml}

        <div class="modal-section">
          <h3>Nearby in Puttur</h3>
          <div class="nearby-grid">
            ${renderNearbyColumn("Nearby Food", nearby.food)}
            ${renderNearbyColumn("Nearby Stays", nearby.stays)}
            ${renderNearbyColumn("Nearby Attractions", nearby.attractions)}
            ${renderNearbyColumn("Transport", nearby.transport)}
          </div>
        </div>

        ${historyHtml}
      </div>
    `;

    // Wire gallery thumbnail clicks
    const modalMainImg = document.getElementById("modalMainImg");
    modalBody.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalBody.querySelectorAll(".gallery-thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (modalMainImg) {
          modalMainImg.src = btn.getAttribute("data-gallery-src");
          modalMainImg.dataset.caption = btn.getAttribute("data-gallery-caption") || place.name;
        }
      });
    });

    // Click main hero photo to enlarge in Lightbox
    const modalHeroWrap = document.getElementById("modalHeroImgWrap");
    if (modalHeroWrap && modalMainImg) {
      modalHeroWrap.addEventListener("click", () => {
        if (modalHeroWrap.dataset.fallbackApplied === "true") return;
        openLightbox(modalMainImg.src, modalMainImg.dataset.caption || place.name);
      });
    }

    // Wire nearby buttons inside modal
    modalBody.querySelectorAll("[data-open-nearby]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPlaceModal(btn.getAttribute("data-open-nearby"), false);
      });
    });

    detailModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const modalDialog = detailModalBackdrop.querySelector(".modal-dialog");
    if (modalDialog) modalDialog.scrollTop = 0;

    if (scrollToReviews) {
      setTimeout(() => {
        const rev = document.getElementById("modalReviewsSection");
        if (rev) rev.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }

  function renderNearbyColumn(title, items) {
    if (!items.length) return "";
    return `
      <div class="nearby-group">
        <h4>${escapeHtml(title)}</h4>
        ${items
          .map(
            (i) => `
          <button type="button" class="nearby-link-btn" data-open-nearby="${escapeHtml(i.id)}">
            <strong>${escapeHtml(i.name)}</strong>
            <small>${escapeHtml(i.locality || i.categoryLabel)}${i.rating ? ` • ★ ${escapeHtml(i.rating)}` : ""}</small>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function closePlaceModal() {
    detailModalBackdrop.hidden = true;
    state.currentModalId = null;
    if (lightboxBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Puttur photograph";
    lightboxCaption.textContent = caption || "";
    lightboxBackdrop.hidden = false;
  }

  function closeLightbox() {
    lightboxBackdrop.hidden = true;
    lightboxImg.src = "";
    if (detailModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function bindEvents() {
    // Mobile nav toggle
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Hero strip thumbs open detail modal
    document.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openPlaceModal(btn.getAttribute("data-open-id"), false));
    });

    // Horizontal row scroll buttons
    document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-scroll-target"));
        const dir = Number(btn.getAttribute("data-dir") || 1);
        if (target) target.scrollBy({ left: dir * 360, behavior: "smooth" });
      });
    });

    // Search input & autocomplete
    searchInput.addEventListener("input", () => {
      renderAutocomplete(searchInput.value);
      updateSearchUI(searchInput.value.trim().length > 0);
    });

    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderAutocomplete(searchInput.value);
    });

    searchInput.addEventListener("keydown", (e) => {
      const items = autocompleteList.querySelectorAll("[data-ac-id]");
      if (e.key === "ArrowDown" && !autocompleteList.hidden && items.length) {
        e.preventDefault();
        state.acActiveIndex = (state.acActiveIndex + 1) % items.length;
        highlightAutocomplete(items);
      } else if (e.key === "ArrowUp" && !autocompleteList.hidden && items.length) {
        e.preventDefault();
        state.acActiveIndex = (state.acActiveIndex - 1 + items.length) % items.length;
        highlightAutocomplete(items);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (state.acActiveIndex >= 0 && items[state.acActiveIndex]) {
          items[state.acActiveIndex].click();
        } else {
          hideAutocomplete();
          updateSearchUI(true);
        }
      } else if (e.key === "Escape") {
        hideAutocomplete();
      }
    });

    searchSubmitBtn.addEventListener("click", () => {
      hideAutocomplete();
      updateSearchUI(true);
    });

    function clearAllSearch() {
      searchInput.value = "";
      updateSearchUI(false);
      searchInput.focus();
    }

    clearSearchBtn.addEventListener("click", clearAllSearch);
    resetLiveSearchBtn.addEventListener("click", clearAllSearch);

    document.querySelectorAll(".example-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        searchInput.value = chip.getAttribute("data-query") || "";
        renderAutocomplete(searchInput.value);
        updateSearchUI(true);
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-input-wrap")) {
        hideAutocomplete();
      }
    });

    // Food filter chips
    document.querySelectorAll("[data-food-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-food-filter]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.foodFilter = chip.getAttribute("data-food-filter");
        renderFoodGrid();
      });
    });

    // Explore All filter chips
    document.querySelectorAll("[data-explore-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-explore-cat]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.exploreCategory = chip.getAttribute("data-explore-cat");
        renderExploreAll();
      });
    });

    // Section jump links that pre-select Explore All filter
    document.querySelectorAll("[data-jump-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.getAttribute("data-jump-cat");
        const targetChip = document.querySelector(`[data-explore-cat="${cat}"]`);
        if (targetChip) targetChip.click();
      });
    });

    resetExploreBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      state.exploreCategory = "All";
      document.querySelectorAll("[data-explore-cat]").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-explore-cat") === "All");
      });
      updateSearchUI(false);
    });

    // Modal & Lightbox close handlers
    modalCloseBtn.addEventListener("click", closePlaceModal);
    detailModalBackdrop.addEventListener("click", (e) => {
      if (e.target === detailModalBackdrop) closePlaceModal();
    });

    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxBackdrop.addEventListener("click", (e) => {
      if (e.target === lightboxBackdrop) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!lightboxBackdrop.hidden) closeLightbox();
        else if (!detailModalBackdrop.hidden) closePlaceModal();
      }
    });
  }

  // Initialize
  renderHeroStats();
  renderMainSections();
  bindEvents();
})();
