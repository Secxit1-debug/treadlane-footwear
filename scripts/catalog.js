/* Treadlane Footwear Export — Interactive 981-SKU Catalog Browser */
(function () {
  "use strict";

  const PAGE_SIZE = 24;

  function initCatalog() {
    const data = Array.isArray(window.FOOTWEAR_CATALOG) ? window.FOOTWEAR_CATALOG : [];
    const resultsEl = document.getElementById("catalog-results");
    if (!resultsEl) return;

    const searchInput = document.getElementById("product-search");
    const optToggle = document.getElementById("catalog-options-toggle");
    const optPanel = document.getElementById("catalog-search-options");
    const optClose = document.getElementById("catalog-options-close");
    const optDone = document.getElementById("catalog-options-done");
    const optClear = document.getElementById("catalog-options-clear");

    const catSelect = document.getElementById("filter-category");
    const seriesSelect = document.getElementById("filter-series");
    const sizeSelect = document.getElementById("filter-size");
    const colorSelect = document.getElementById("filter-color");
    const sortSelect = document.getElementById("catalog-sort");
    const seriesBar = document.getElementById("series-chip-bar");
    const statusEl = document.getElementById("catalog-status");
    const totalCountEl = document.getElementById("catalog-total-count");
    const pagEl = document.getElementById("catalog-pagination");
    const viewListBtn = document.getElementById("view-list-btn");
    const viewGridBtn = document.getElementById("view-grid-btn");

    const state = {
      q: "",
      category: "",
      series: "",
      size: "",
      colorTone: "",
      sort: "featured",
      view: "grid",
      page: 1
    };

    // Hydrate from URL params
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) state.q = params.get("q");
    if (params.get("cat")) state.category = params.get("cat");
    if (params.get("series")) state.series = params.get("series");
    if (searchInput && state.q) searchInput.value = state.q;
    if (catSelect && state.category) catSelect.value = state.category;

    if (totalCountEl) totalCountEl.textContent = String(data.length);

    // Populate Series select & quick-jump chips
    const seriesCounts = {};
    data.forEach((x) => {
      seriesCounts[x.series] = (seriesCounts[x.series] || 0) + 1;
    });
    const sortedSeries = Object.keys(seriesCounts).sort((a, b) => seriesCounts[b] - seriesCounts[a]);

    if (seriesSelect) {
      sortedSeries.forEach((ser) => {
        const opt = document.createElement("option");
        opt.value = ser;
        opt.textContent = `${ser} (${seriesCounts[ser]})`;
        seriesSelect.appendChild(opt);
      });
      if (state.series) seriesSelect.value = state.series;
    }

    // Populate Size select
    if (sizeSelect) {
      ["36", "36.5", "37", "37.5", "38", "38.5", "39", "39.5", "40", "40.5", "41", "41.5", "42", "42.5", "43", "44", "45", "46", "46.5"].forEach((sz) => {
        const opt = document.createElement("option");
        opt.value = sz;
        opt.textContent = `EU ${sz}`;
        sizeSelect.appendChild(opt);
      });
    }

    function renderSeriesChips() {
      if (!seriesBar) return;
      const chips = [
        `<button type="button" class="series-chip" data-chip-series="" aria-pressed="${state.series === "" ? "true" : "false"}">All Series (${data.length})</button>`
      ];
      sortedSeries.forEach((ser) => {
        chips.push(
          `<button type="button" class="series-chip" data-chip-series="${window.Treadlane.escapeHtml(ser)}" aria-pressed="${state.series === ser ? "true" : "false"}">${window.Treadlane.escapeHtml(ser)} (${seriesCounts[ser]})</button>`
        );
      });
      seriesBar.innerHTML = chips.join("");
      seriesBar.querySelectorAll("[data-chip-series]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.series = btn.getAttribute("data-chip-series");
          state.page = 1;
          if (seriesSelect) seriesSelect.value = state.series;
          render();
        });
      });
    }

    function getFiltered() {
      const q = state.q.trim().toLowerCase();
      let list = data.filter((item) => {
        if (state.category && item.category !== state.category) return false;
        if (state.series && item.series !== state.series) return false;
        if (state.size && !(item.sizes || []).includes(state.size)) return false;
        if (state.colorTone) {
          const c = (item.color || "").toLowerCase();
          const toneGroups = {
            white: ["white", "cream", "ivory", "bone", "oat"],
            grey: ["grey", "silver", "cement", "stone", "elephant"],
            black: ["black", "charcoal", "stealth"],
            blue: ["blue", "navy", "aqua", "sky"],
            green: ["green", "olive", "mint", "moss"],
            pink: ["pink", "lavender", "lilac", "plum", "violet", "rose"],
            brown: ["brown", "espresso", "gum", "khaki", "sand", "coffee", "mushroom"]
          };
          const terms = toneGroups[state.colorTone] || [state.colorTone];
          if (!terms.some((t) => c.includes(t))) return false;
        }
        if (q) {
          const hay = `${item.name} ${item.code} ${item.series} ${item.color} ${item.categoryLabel} ${item.id}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === "series") {
        list = [...list].sort((a, b) => a.series.localeCompare(b.series));
      } else if (state.sort === "code") {
        list = [...list].sort((a, b) => a.code.localeCompare(b.code));
      }
      return list;
    }

    function render() {
      renderSeriesChips();
      const filtered = getFiltered();
      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filtered.slice(start, start + PAGE_SIZE);

      if (statusEl) {
        statusEl.textContent = filtered.length
          ? `Showing ${start + 1}–${Math.min(start + slice.length, filtered.length)} of ${filtered.length} matching models`
          : "No models matched your current filters.";
      }

      if (!slice.length) {
        resultsEl.className = "";
        resultsEl.innerHTML = `
          <div style="background:var(--white);border:1px solid var(--line);padding:36px;text-align:center">
            <h3 style="margin-bottom:8px">No matching footwear found</h3>
            <p style="color:var(--muted)">Try clearing your keyword or switching to another model series.</p>
            <button type="button" id="empty-reset-btn" class="button solid">Reset all filters</button>
          </div>`;
        const resetBtn = document.getElementById("empty-reset-btn");
        if (resetBtn) resetBtn.addEventListener("click", resetFilters);
        pagEl.innerHTML = "";
        return;
      }

      const esc = window.Treadlane.escapeHtml;
      const waNum = window.Treadlane.WA_NUMBER;
      if (state.view === "list") {
        resultsEl.className = "product-rows";
        resultsEl.innerHTML = slice
          .map((item, idx) => {
            const primaryImg = (item.images && item.images[0]) || item.localThumb || "";
            const fallback = item.localThumb || "assets/shoes/1906r-1.jpg";
            const lazyAttr = idx < 8 ? "" : ' loading="lazy"';
            const waMsg = `Hello Treadlane Footwear, I'd like to ask the price and stock for ${item.name} (${item.code}, ${item.series} series).`;
            const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`;
            return `
              <li class="product-row">
                <a class="row-thumbnail" href="product.html?id=${encodeURIComponent(item.id)}">
                  <img src="${esc(primaryImg)}" data-fallback="${esc(fallback)}" alt="${esc(item.name)}"${lazyAttr} onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}">
                </a>
                <div class="row-copy">
                  <a href="product.html?id=${encodeURIComponent(item.id)}"><h3>${esc(item.name)}</h3></a>
                  <div class="row-tags">
                    <span>${esc(item.series)}</span>
                    <span>${esc(item.code)}</span>
                    <span>${esc(item.categoryLabel)}</span>
                    <span>${esc(item.sizeRange)}</span>
                  </div>
                </div>
                <div class="row-right">
                  <div style="text-align:right">
                    <div class="wa-price-note"><span class="wa-dot" aria-hidden="true"></span>Inquire price on WhatsApp</div>
                    <div style="font-size:11px;color:var(--muted);font-weight:700">MOQ ${item.moq} · Mixed EU sizes</div>
                  </div>
                  <a class="button wa-btn" href="${waHref}" target="_blank" rel="noopener noreferrer" style="min-height:38px;padding:8px 14px">WhatsApp Price &#8599;</a>
                  <button type="button" class="button ghost" data-add-quote="${esc(item.id)}" style="min-height:38px;padding:8px 12px" title="Add to Shortlist">+</button>
                </div>
              </li>`;
          })
          .join("");
      } else {
        resultsEl.className = "catalog-grid-mode";
        resultsEl.innerHTML = slice
          .map((item, idx) => {
            const primaryImg = (item.images && item.images[0]) || item.localThumb || "";
            const fallback = item.localThumb || "assets/shoes/1906r-1.jpg";
            const lazyAttr = idx < 8 ? "" : ' loading="lazy"';
            const waMsg = `Hello Treadlane Footwear, I'd like to ask the price and stock for ${item.name} (${item.code}, ${item.series} series).`;
            const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`;
            return `
              <article class="sku-card">
                <a class="sku-card-media" href="product.html?id=${encodeURIComponent(item.id)}">
                  <img src="${esc(primaryImg)}" data-fallback="${esc(fallback)}" alt="${esc(item.name)}"${lazyAttr} onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}">
                  <span class="sku-series-badge">${esc(item.series)}</span>
                </a>
                <div class="sku-card-body">
                  <a class="sku-card-title" href="product.html?id=${encodeURIComponent(item.id)}">${esc(item.name)}</a>
                  <div class="sku-card-meta">${esc(item.code)} · ${esc(item.color)}</div>
                  <div class="sku-card-meta">${esc(item.sizeRange)}</div>
                  <div class="sku-card-price-row">
                    <span class="wa-price-note"><span class="wa-dot" aria-hidden="true"></span>Ask price on WhatsApp</span>
                    <span style="font-size:12px;color:var(--muted);font-weight:700">MOQ ${item.moq}</span>
                  </div>
                  <div class="sku-card-actions">
                    <a class="button ghost" href="product.html?id=${encodeURIComponent(item.id)}">Details</a>
                    <a class="button wa-btn" href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp &#8599;</a>
                    <button type="button" class="button ghost icon-only" data-add-quote="${esc(item.id)}" title="Add to Shortlist" aria-label="Add ${esc(item.code)} to shortlist">+</button>
                  </div>
                </div>
              </article>`;
          })
          .join("");
      }

      resultsEl.querySelectorAll("[data-add-quote]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-add-quote");
          const prod = data.find((x) => x.id === id);
          window.Treadlane.addToCart(prod, 10, "Mixed EU 36–45");
        });
      });

      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!pagEl) return;
      if (totalPages <= 1) {
        pagEl.innerHTML = "";
        return;
      }
      const buttons = [];
      const cur = state.page;
      buttons.push(`<button type="button" data-page="${Math.max(1, cur - 1)}" ${cur === 1 ? "disabled" : ""}>&larr;</button>`);

      const pages = new Set([1, 2, cur - 1, cur, cur + 1, totalPages - 1, totalPages]);
      let prev = 0;
      Array.from(pages)
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b)
        .forEach((p) => {
          if (prev && p - prev > 1) buttons.push(`<span style="padding:0 4px;color:var(--muted)">&hellip;</span>`);
          buttons.push(`<button type="button" data-page="${p}" ${p === cur ? 'aria-current="page"' : ""}>${p}</button>`);
          prev = p;
        });

      buttons.push(`<button type="button" data-page="${Math.min(totalPages, cur + 1)}" ${cur === totalPages ? "disabled" : ""}>&rarr;</button>`);
      pagEl.innerHTML = buttons.join("");
      pagEl.querySelectorAll("[data-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.page = Number(btn.getAttribute("data-page")) || 1;
          render();
          window.scrollTo({ top: 180, behavior: "smooth" });
        });
      });
    }

    function resetFilters() {
      state.q = "";
      state.category = "";
      state.series = "";
      state.size = "";
      state.colorTone = "";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (catSelect) catSelect.value = "";
      if (seriesSelect) seriesSelect.value = "";
      if (sizeSelect) sizeSelect.value = "";
      if (colorSelect) colorSelect.value = "";
      render();
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.q = searchInput.value;
        state.page = 1;
        render();
      });
    }
    if (catSelect) {
      catSelect.addEventListener("change", () => {
        state.category = catSelect.value;
        state.page = 1;
        render();
      });
    }
    if (seriesSelect) {
      seriesSelect.addEventListener("change", () => {
        state.series = seriesSelect.value;
        state.page = 1;
        render();
      });
    }
    if (sizeSelect) {
      sizeSelect.addEventListener("change", () => {
        state.size = sizeSelect.value;
        state.page = 1;
        render();
      });
    }
    if (colorSelect) {
      colorSelect.addEventListener("change", () => {
        state.colorTone = colorSelect.value;
        state.page = 1;
        render();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        state.page = 1;
        render();
      });
    }
    if (optToggle && optPanel) {
      optToggle.addEventListener("click", () => {
        const nextHidden = !optPanel.hidden;
        optPanel.hidden = nextHidden;
        optToggle.setAttribute("aria-expanded", nextHidden ? "false" : "true");
      });
    }
    if (optClose && optPanel) {
      optClose.addEventListener("click", () => {
        optPanel.hidden = true;
        if (optToggle) optToggle.setAttribute("aria-expanded", "false");
      });
    }
    if (optDone && optPanel) {
      optDone.addEventListener("click", () => {
        optPanel.hidden = true;
        if (optToggle) optToggle.setAttribute("aria-expanded", "false");
      });
    }
    if (optClear) {
      optClear.addEventListener("click", resetFilters);
    }

    if (viewListBtn && viewGridBtn) {
      viewListBtn.addEventListener("click", () => {
        state.view = "list";
        viewListBtn.setAttribute("aria-pressed", "true");
        viewGridBtn.setAttribute("aria-pressed", "false");
        render();
      });
      viewGridBtn.addEventListener("click", () => {
        state.view = "grid";
        viewGridBtn.setAttribute("aria-pressed", "true");
        viewListBtn.setAttribute("aria-pressed", "false");
        render();
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", initCatalog);
})();
