/* Treadlane Footwear Export — Single Product Detail Page Controller */
(function () {
  "use strict";

  function initDetail() {
    const root = document.getElementById("product-detail-root");
    if (!root || !Array.isArray(window.FOOTWEAR_CATALOG)) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product =
      window.FOOTWEAR_CATALOG.find((x) => x.id === id) ||
      window.FOOTWEAR_CATALOG[0];

    if (!product) return;

    document.title = `${product.name} | Treadlane Footwear Export`;
    const esc = window.Treadlane.escapeHtml;

    const bcCat = document.getElementById("bc-category");
    const bcName = document.getElementById("bc-name");
    if (bcCat) {
      bcCat.textContent = product.categoryLabel;
      bcCat.href = `catalog.html?cat=${encodeURIComponent(product.category)}`;
    }
    if (bcName) bcName.textContent = product.code;

    const fallback = product.localThumb || "assets/shoes/1906r-1.jpg";
    const gallery = product.images && product.images.length ? product.images : [fallback];
    const mainPhoto = document.getElementById("product-main-photo");
    const fullLink = document.getElementById("product-full-link");
    const thumbsWrap = document.getElementById("detail-thumbs");

    if (mainPhoto) {
      mainPhoto.src = gallery[0];
      mainPhoto.alt = product.name;
      mainPhoto.onerror = function () {
        if (this.src !== fallback) this.src = fallback;
      };
    }
    if (fullLink) fullLink.href = gallery[0];

    if (thumbsWrap) {
      thumbsWrap.innerHTML = gallery
        .map(
          (url, i) => `
            <button type="button" class="detail-thumb-btn" data-thumb-idx="${i}" aria-current="${i === 0 ? "true" : "false"}" aria-label="View angle ${i + 1}">
              <img src="${esc(url)}" alt="${esc(product.code)} angle ${i + 1}" onerror="this.closest('button').style.display='none'">
            </button>`
        )
        .join("");

      thumbsWrap.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-thumb-idx")) || 0;
          const nextUrl = gallery[idx] || fallback;
          if (mainPhoto) mainPhoto.src = nextUrl;
          if (fullLink) fullLink.href = nextUrl;
          thumbsWrap.querySelectorAll("[data-thumb-idx]").forEach((b) => b.setAttribute("aria-current", "false"));
          btn.setAttribute("aria-current", "true");
        });
      });
    }

    document.getElementById("detail-eyebrow").textContent = `${product.categoryLabel} · ${product.series} Series`;
    document.getElementById("detail-title").textContent = product.name;

    document.getElementById("detail-tags").innerHTML = [
      product.series,
      product.code,
      product.color,
      product.sizeRange,
      `MOQ ${product.moq} pairs`
    ]
      .map((t) => `<span>${esc(t)}</span>`)
      .join("");

    document.getElementById("detail-tiers").innerHTML = `
      <div class="tier-box"><span>Sample Order</span><strong>1–9 Pairs</strong></div>
      <div class="tier-box"><span>Wholesale MOQ</span><strong>${product.moq} Pairs</strong></div>
      <div class="tier-box"><span>OEM Box Run</span><strong>100+ Pairs</strong></div>
      <div class="tier-box"><span>Dispatch</span><strong>5–18 Days</strong></div>
    `;

    // EU Size selector
    let selectedSize = "Mixed EU 36–45";
    const sizeMatrix = document.getElementById("detail-size-matrix");
    const qtyInput = document.getElementById("detail-qty");
    const waBtn = document.getElementById("detail-wa-link");

    function updateWhatsAppLink() {
      if (!waBtn) return;
      const qty = Math.max(1, parseInt(qtyInput && qtyInput.value, 10) || 10);
      const msg = `Hello Treadlane Footwear, I'd like to ask the price and stock for ${product.name} (${product.code}, ${product.series} series) — Size preference: ${selectedSize}, Quantity: ${qty} pairs.`;
      waBtn.href = `https://wa.me/${window.Treadlane.WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    if (sizeMatrix) {
      const opts = ["Mixed EU 36–45", ...(product.sizes || [])];
      sizeMatrix.innerHTML = opts
        .map(
          (sz, i) =>
            `<button type="button" class="size-pill" data-pick-size="${esc(sz)}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(sz === "Mixed EU 36–45" ? "Mixed Run" : `EU ${sz}`)}</button>`
        )
        .join("");

      sizeMatrix.querySelectorAll("[data-pick-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSize = btn.getAttribute("data-pick-size");
          sizeMatrix.querySelectorAll("[data-pick-size]").forEach((b) => b.setAttribute("aria-pressed", "false"));
          btn.setAttribute("aria-pressed", "true");
          updateWhatsAppLink();
        });
      });
    }

    if (qtyInput) {
      qtyInput.addEventListener("change", updateWhatsAppLink);
      qtyInput.addEventListener("input", updateWhatsAppLink);
    }

    // Add to Quote / Direct Inquiry links
    const addBtn = document.getElementById("detail-add-quote");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const qty = Math.max(1, parseInt(qtyInput && qtyInput.value, 10) || 10);
        window.Treadlane.addToCart(product, qty, selectedSize);
      });
    }

    const enquireLink = document.getElementById("detail-enquire-link");
    if (enquireLink) {
      enquireLink.href = `quote.html?product=${encodeURIComponent(product.category)}&model=${encodeURIComponent(`${product.code} — ${product.name}`)}`;
    }

    updateWhatsAppLink();

    // Specs Table
    document.getElementById("detail-spec-table").innerHTML = `
      <div><dt>Model / Style Code</dt><dd>${esc(product.code)} (Catalog Ref: ${esc(product.id)})</dd></div>
      <div><dt>Footwear Series</dt><dd>${esc(product.series)} · ${esc(product.categoryLabel)}</dd></div>
      <div><dt>Colorway</dt><dd>${esc(product.color)}</dd></div>
      <div><dt>Upper Construction</dt><dd>${esc(product.upperSpec)}</dd></div>
      <div><dt>Midsole &amp; Outsole</dt><dd>${esc(product.soleSpec)}</dd></div>
      <div><dt>Available EU Run</dt><dd>${esc((product.sizes || []).join(", "))}</dd></div>
      <div><dt>Export Packing</dt><dd>${esc(product.packing)}</dd></div>
      <div><dt>Lead Time</dt><dd>${esc(product.leadTime)}</dd></div>
    `;

    // Narrative
    document.getElementById("detail-about-copy").innerHTML = `
      <h2>About this export model</h2>
      <p><strong>${esc(product.name)}</strong> is supplied directly from our Jinjiang footwear lines for international distributors, streetwear boutiques and e-commerce buyers. Built on the ${esc(product.series)} silhouette, it pairs ${esc(product.upperSpec.toLowerCase())} with ${esc(product.soleSpec.toLowerCase())}.</p>
      <h3>Carton packing &amp; quality inspection</h3>
      <p>Every wholesale batch undergoes pre-shipment visual and stitch-tension inspection under AQL 2.5 standards. Standard export packing is ${esc(product.packing.toLowerCase())}, with optional custom shoeboxes, hangtags and silica-gel moisture protection for ocean freight.</p>
      <h3>Ordering &amp; OEM private-label notes</h3>
      <p>Sample orders (1–9 pairs) dispatch within 5–7 business days via DHL/FedEx air courier. Mixed-size wholesale runs start at ${product.moq} pairs per model, and OEM private-label box branding starts from 100 pairs.</p>
    `;

    // Related models in same series
    const related = window.FOOTWEAR_CATALOG.filter((x) => x.series === product.series && x.id !== product.id).slice(0, 4);
    const relGrid = document.getElementById("detail-related-grid");
    if (relGrid) {
      relGrid.innerHTML = related
        .map((item) => {
          const imgSrc = (item.images && item.images[0]) || item.localThumb || fallback;
          const fb = item.localThumb || fallback;
          return `
            <article class="sku-card">
              <a class="sku-card-media" href="product.html?id=${encodeURIComponent(item.id)}">
                <img src="${esc(imgSrc)}" alt="${esc(item.name)}" loading="lazy" onerror="if(this.src!=='${esc(fb)}'){this.src='${esc(fb)}';}">
                <span class="sku-series-badge">${esc(item.series)}</span>
              </a>
              <div class="sku-card-body">
                <a class="sku-card-title" href="product.html?id=${encodeURIComponent(item.id)}">${esc(item.name)}</a>
                <div class="sku-card-price-row">
                  <span class="wa-price-note"><span class="wa-dot" aria-hidden="true"></span>Ask price on WhatsApp</span>
                </div>
              </div>
            </article>`;
        })
        .join("");
    }
  }

  document.addEventListener("DOMContentLoaded", initDetail);
})();
