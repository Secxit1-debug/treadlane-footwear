/* Treadlane Footwear Export — Shared App, i18n, Quote Cart & Interactive Controls */
(function () {
  "use strict";

  const CART_KEY = "treadlane_quote_cart_v1";
  const LANG_KEY = "treadlane_lang_v1";
  const WA_NUMBER = "8615105915433";
  const SALES_EMAIL = "sales@treadlane-footwear.com";

  // Multilingual UI dictionary (mirrors xuatong.com's language menu)
  const I18N = {
    en: {
      topline: "For importers, distributors, boutiques & wholesale footwear buyers",
      nav_products: "Products",
      nav_factory: "Our Factory",
      nav_oem: "OEM Packaging",
      nav_guides: "Buying Guides",
      nav_quote: "Request a wholesale quote",
      hero_kicker: "FACTORY DIRECT · OEM / PRIVATE LABEL · WHOLESALE",
      hero_h1_1: "Retro Runners &",
      hero_h1_2: "Chunky Sneakers",
      hero_intro:
        "Explore our 981+ retro running, sculpted dad-sneaker, heritage suede and slip-on showroom directly from Jinjiang production lines. Message us on WhatsApp anytime to check real-time stock and pricing.",
      hero_cta1: "Browse all 981 models",
      hero_cta2: "Wholesale & OEM enquiry",
      hero_watch: "Explore factory workflow",
      ben_1_t: "Factory direct",
      ben_1_p: "Direct factory sourcing from Jinjiang footwear production lines",
      ben_2_t: "Your brand, your box",
      ben_2_p: "Custom OEM shoeboxes, hangtags, tissue paper and master cartons",
      ben_3_t: "WhatsApp direct",
      ben_3_p: "Message us on WhatsApp anytime for live pricing, sizing and shipping quotes",
      showroom_kicker: "PRODUCT RANGE",
      showroom_h2: "Choose your silhouette.",
      showroom_p: "Compare chunky sculpted runners, breathable mesh joggers, heritage suede models and resort mules before requesting a quote.",
      featured_kicker: "CURATED EXPORT PICKS",
      featured_h2: "Ready-to-ship flagship models.",
      faq_h2: "Before you order",
      inq_kicker: "Request a wholesale quote",
      inq_h2: "Tell us what you need to source.",
      inq_p: "Send your model series, quantity and destination port to confirm availability, carton packing spec and pricing directly via WhatsApp or email."
    },
    zh: {
      topline: "面向海外进口商、批发分销商、买手店与跨境独立站采购",
      nav_products: "产品目录",
      nav_factory: "生产工厂",
      nav_oem: "OEM定制包装",
      nav_guides: "采购指南",
      nav_quote: "获取批发报价",
      hero_kicker: "工厂直供 · OEM 贴牌包装 · 外贸展厅",
      hero_h1_1: "复古跑鞋与",
      hero_h1_2: "老爹鞋外贸展示",
      hero_intro:
        "依托晋江现代化制鞋产线，展示 981 款复古跑鞋、老爹鞋、麂皮经典休闲鞋与半拖系列。支持 10 双起混码试单与 OEM 定制鞋盒，如需购买欢迎随时在 WhatsApp 咨询实时价格。",
      hero_cta1: "浏览全部 981 款鞋型",
      hero_cta2: "批发与 OEM 询价",
      hero_watch: "查看工厂生产流程",
      ben_1_t: "工厂源头直供",
      ben_1_p: "晋江制鞋基地直接出货，无中间商加价",
      ben_2_t: "定制品牌包装",
      ben_2_p: "支持定制外贸鞋盒、吊牌、拷贝纸与出口外箱",
      ben_3_t: "WhatsApp 实时报价",
      ben_3_p: "网页仅作展示，如需购买请直接在 WhatsApp 询问实时报价与尺码库存",
      showroom_kicker: "产品矩阵",
      showroom_h2: "按系列挑选鞋款。",
      showroom_p: "先对比老爹鞋、透气网面跑鞋、复古麂皮休闲鞋及半拖系列，再在 WhatsApp 联系询价。",
      featured_kicker: "热销出口推荐",
      featured_h2: "主推展示鞋款。",
      faq_h2: "下单前常见问题",
      inq_kicker: "申请外贸报价",
      inq_h2: "告诉我们您的采购需求。",
      inq_p: "填写所需系列、预估数量和目的港，即可生成询盘单并在 WhatsApp 上向我们询问价格与交期。"
    },
    es: {
      topline: "Para importadores, distribuidores y compradores mayoristas de calzado",
      nav_products: "Productos",
      nav_factory: "Nuestra Fábrica",
      nav_oem: "Empaque OEM",
      nav_guides: "Guías de Compra",
      nav_quote: "Solicitar cotización",
      hero_kicker: "FÁBRICA DIRECTA · MARCA PRIVADA OEM · CATÁLOGO",
      hero_h1_1: "Runners Retro y",
      hero_h1_2: "Zapatillas Chunky",
      hero_intro:
        "Explora más de 981 modelos de zapatillas retro, runners técnicos y calzado casual directamente desde nuestra fábrica en Jinjiang. Para comprar o consultar precios, escríbenos por WhatsApp.",
      hero_cta1: "Ver los 981 modelos",
      hero_cta2: "Consulta mayorista y OEM",
      hero_watch: "Ver proceso de fábrica",
      ben_1_t: "Directo de fábrica",
      ben_1_p: "Suministro directo desde nuestra línea de producción en Jinjiang",
      ben_2_t: "Tu marca, tu caja",
      ben_2_p: "Cajas OEM personalizadas, etiquetas y cartones de exportación",
      ben_3_t: "Precios por WhatsApp",
      ben_3_p: "Catálogo de exhibición: consulta precios y tallas directamente por WhatsApp",
      showroom_kicker: "CATÁLOGO DE PRODUCTOS",
      showroom_h2: "Elige tu silueta.",
      showroom_p: "Compara zapatillas chunky, runners de malla transpirable, gamuza clásica y mules antes de consultar por WhatsApp.",
      featured_kicker: "SELECCIÓN DE EXPORTACIÓN",
      featured_h2: "Modelos destacados.",
      faq_h2: "Antes de ordenar",
      inq_kicker: "Solicitar cotización por WhatsApp",
      inq_h2: "Cuéntanos qué necesitas importar.",
      inq_p: "Envía la serie, cantidad estimada y puerto de destino para confirmar disponibilidad y precio por WhatsApp."
    }
  };

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {}
    updateCartUI();
  }

  function showToast(msg) {
    let el = document.getElementById("tl-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "tl-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function addToCart(product, qty, size) {
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((x) => x.id === product.id);
    if (existing) {
      existing.qty = (existing.qty || 10) + (qty || 10);
      if (size) existing.size = size;
    } else {
      cart.push({
        id: product.id,
        code: product.code,
        name: product.name,
        series: product.series,
        thumb: product.localThumb || (product.images && product.images[0]) || "",
        qty: qty || 10,
        size: size || "Mixed EU 36–45"
      });
    }
    saveCart(cart);
    showToast(`Added ${product.code} to wholesale quote list (${cart.length} SKU${cart.length > 1 ? "s" : ""})`);
  }

  function removeFromCart(id) {
    const cart = getCart().filter((x) => x.id !== id);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function ensureDrawerMarkup() {
    if (document.getElementById("quote-drawer")) return;
    const html = `
      <div id="drawer-backdrop" class="drawer-backdrop" hidden></div>
      <aside id="quote-drawer" class="quote-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" hidden>
        <div class="drawer-head">
          <div>
            <strong id="drawer-title" style="font-size:16px">Wholesale Quote Shortlist</strong>
            <div style="font-size:12px;opacity:.78">Mixed SKUs · Min 10 pairs recommended</div>
          </div>
          <button type="button" id="drawer-close" aria-label="Close shortlist" style="background:none;border:0;color:#fff;font-size:24px;line-height:1">&times;</button>
        </div>
        <div id="drawer-body" class="drawer-body"></div>
        <div class="drawer-foot">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
            <span>Selected Styles</span>
            <span id="drawer-summary">0 SKUs · 0 pairs</span>
          </div>
          <a href="quote.html" class="button solid" style="width:100%">Proceed to Quote Form <span class="arrow">&#8599;</span></a>
          <button type="button" id="drawer-clear" class="button ghost" style="width:100%;min-height:38px">Clear Shortlist</button>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML("beforeend", html);

    document.getElementById("drawer-close").addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.getElementById("drawer-clear").addEventListener("click", () => {
      clearCart();
      showToast("Quote shortlist cleared");
    });
  }

  function openDrawer() {
    ensureDrawerMarkup();
    renderDrawerBody();
    document.getElementById("drawer-backdrop").hidden = false;
    document.getElementById("quote-drawer").hidden = false;
  }

  function closeDrawer() {
    const bd = document.getElementById("drawer-backdrop");
    const dr = document.getElementById("quote-drawer");
    if (bd) bd.hidden = true;
    if (dr) dr.hidden = true;
  }

  function renderDrawerBody() {
    const body = document.getElementById("drawer-body");
    const summary = document.getElementById("drawer-summary");
    if (!body) return;
    const cart = getCart();
    if (!cart.length) {
      body.innerHTML = `
        <div style="padding:28px 12px;text-align:center;color:var(--muted)">
          <p><strong>No styles shortlisted yet.</strong></p>
          <p style="font-size:13px">Browse the 981-SKU footwear catalog and click <b>+ Quote</b> on any model to build an export inquiry.</p>
          <a href="catalog.html" class="button solid" style="margin-top:8px">Browse Catalog &#8599;</a>
        </div>`;
      summary.textContent = "0 SKUs · 0 pairs";
      return;
    }

    let totalPairs = 0;
    body.innerHTML = cart
      .map((item) => {
        const qty = Number(item.qty) || 10;
        totalPairs += qty;
        return `
          <div class="drawer-item">
            <img src="${escapeHtml(item.thumb || "assets/shoes/1906r-1.jpg")}" alt="${escapeHtml(item.code)}" loading="lazy">
            <div style="min-width:0">
              <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(item.name)}</div>
              <div style="font-size:12px;color:var(--muted)">${escapeHtml(item.code)} · ${escapeHtml(item.series)} · ${escapeHtml(item.size || "Mixed EU 36–45")}</div>
              <div style="margin-top:6px;display:flex;align-items:center;gap:6px">
                <label style="font-size:11px;color:var(--muted)">Pairs:
                  <input type="number" min="1" step="5" value="${qty}" data-cart-qty="${escapeHtml(item.id)}" style="width:66px;padding:3px 6px;border:1px solid var(--line);font-size:12px">
                </label>
              </div>
            </div>
            <button type="button" data-cart-remove="${escapeHtml(item.id)}" aria-label="Remove" style="background:none;border:0;color:var(--muted);font-size:18px">&times;</button>
          </div>`;
      })
      .join("");

    summary.textContent = `${cart.length} SKU${cart.length > 1 ? "s" : ""} · ${totalPairs} pairs`;

    body.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-cart-remove")));
    });
    body.querySelectorAll("[data-cart-qty]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const id = inp.getAttribute("data-cart-qty");
        const val = Math.max(1, parseInt(inp.value, 10) || 10);
        const next = getCart();
        const target = next.find((x) => x.id === id);
        if (target) {
          target.qty = val;
          saveCart(next);
        }
      });
    });
  }

  function updateCartUI() {
    const cart = getCart();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(cart.length);
    });
    renderDrawerBody();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const labelMap = { en: "EN", zh: "中文", es: "ES" };
    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.textContent = labelMap[lang] || "EN";
    });
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-current", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
  }

  function initHeaderInteractions() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
      btn.addEventListener("click", openDrawer);
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-set-lang"));
        const details = btn.closest("details");
        if (details) details.open = false;
      });
    });

    let savedLang = "en";
    try {
      savedLang = localStorage.getItem(LANG_KEY) || "en";
    } catch (_) {}
    if (savedLang !== "en") applyLanguage(savedLang);
  }

  function initHeroStage() {
    const stage = document.querySelector("[data-stage-showcase]");
    if (!stage) return;
    const panels = Array.from(stage.querySelectorAll("[data-stage-panel]"));
    const btns = Array.from(stage.querySelectorAll("[data-stage-select]"));
    let active = 0;

    function showPanel(idx) {
      active = idx % panels.length;
      panels.forEach((p, i) => p.setAttribute("aria-hidden", i === active ? "false" : "true"));
      btns.forEach((b, i) => b.setAttribute("aria-pressed", i === active ? "true" : "false"));
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        showPanel(Number(btn.getAttribute("data-stage-select")) || 0);
      });
    });

    setInterval(() => showPanel(active + 1), 6500);
  }

  function initFactoryTabs() {
    const wrap = document.querySelector("[data-factory-tabs]");
    if (!wrap) return;
    const img = document.getElementById("factory-stage-img");
    const cap = document.getElementById("factory-stage-caption");
    const time = document.getElementById("factory-stage-step");
    const tabs = Array.from(wrap.querySelectorAll("[data-stage-img]"));

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-pressed", "false"));
        tab.setAttribute("aria-pressed", "true");
        if (img) img.src = tab.getAttribute("data-stage-img");
        if (cap) cap.textContent = tab.getAttribute("data-stage-caption") || "";
        if (time) time.textContent = tab.getAttribute("data-stage-num") || "";
      });
    });
  }

  function initHomeFeatured() {
    const grid = document.getElementById("home-featured-grid");
    if (!grid || !Array.isArray(window.FOOTWEAR_CATALOG)) return;

    const targetSeries = ["1906R", "9060", "MR530", "MR740", "2002R", "990", "991", "M1000"];
    const picks = [];
    for (const ser of targetSeries) {
      const found = window.FOOTWEAR_CATALOG.find(
        (x) => x.series === ser && x.localThumb && !picks.some((p) => p.id === x.id)
      );
      if (found) picks.push(found);
    }

    grid.innerHTML = picks
      .map((item) => {
        const imgSrc = item.localThumb || (item.images && item.images[0]) || "";
        const waMsg = `Hello Treadlane Footwear, I'd like to ask the price and stock for ${item.name} (${item.code}, ${item.series} series).`;
        const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`;
        return `
          <article class="sku-card">
            <a class="sku-card-media" href="product.html?id=${encodeURIComponent(item.id)}">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.name)}">
              <span class="sku-series-badge">${escapeHtml(item.series)}</span>
            </a>
            <div class="sku-card-body">
              <a class="sku-card-title" href="product.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a>
              <div class="sku-card-meta">${escapeHtml(item.code)} · ${escapeHtml(item.sizeRange)}</div>
              <div class="sku-card-price-row">
                <span class="wa-price-note"><span class="wa-dot" aria-hidden="true"></span>Ask price on WhatsApp</span>
                <span style="font-size:12px;color:var(--muted);font-weight:700">MOQ ${item.moq}</span>
              </div>
              <div class="sku-card-actions">
                <a class="button ghost" href="product.html?id=${encodeURIComponent(item.id)}">Specs</a>
                <a class="button wa-btn" href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp &#8599;</a>
                <button type="button" class="button ghost icon-only" data-add-quote="${escapeHtml(item.id)}" title="Add to Shortlist" aria-label="Add ${escapeHtml(item.code)} to shortlist">+</button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-add-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-quote");
        const prod = window.FOOTWEAR_CATALOG.find((x) => x.id === id);
        addToCart(prod, 10, "Mixed EU 36–45");
      });
    });
  }

  function initQuoteForms() {
    const form = document.getElementById("quote-form");
    if (!form) return;

    const specsField = form.querySelector("[name='specs']");
    const productSelect = form.querySelector("[name='product']");
    const params = new URLSearchParams(window.location.search);
    const paramModel = params.get("model");
    const paramProduct = params.get("product");
    const paramOem = params.get("oem");

    if (paramProduct && productSelect) {
      const opt = Array.from(productSelect.options).find((o) => o.value === paramProduct);
      if (opt) productSelect.value = paramProduct;
    }

    // Pre-fill specs with shortlisted SKUs or URL ?model=
    const cart = getCart();
    if (productSelect && !paramProduct && cart.length) {
      const mixedOpt = Array.from(productSelect.options).find((o) => o.value === "mixed");
      if (mixedOpt) productSelect.value = "mixed";
    }
    if (specsField && !specsField.value.trim()) {
      const lines = [];
      if (paramModel) lines.push(`Interested Model: ${paramModel}`);
      if (paramOem === "1") lines.push("OEM Request: Custom private-label shoebox, hangtag & master carton printing.");
      if (cart.length) {
        lines.push("Shortlisted SKUs from catalog:");
        cart.forEach((c) => {
          lines.push(`- ${c.code} (${c.series}) × ${c.qty} pairs · ${c.size}`);
        });
      }
      if (lines.length) specsField.value = lines.join("\n");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const selectedOpt = productSelect && productSelect.selectedIndex >= 0 ? productSelect.options[productSelect.selectedIndex] : null;
      const product = (selectedOpt && selectedOpt.value ? selectedOpt.textContent.trim() : "") || fd.get("product") || "Footwear Wholesale";
      const company = fd.get("company") || "";
      const quantity = fd.get("quantity") || "";
      const destination = fd.get("destination") || "";
      const incoterm = fd.get("incoterm") || "FOB Xiamen / Jinjiang";
      const specs = fd.get("specs") || "";

      const summaryText = [
        "Hello Treadlane Footwear, I'd like a wholesale export quote:",
        `• Product Range: ${product}`,
        `• Company / Buyer: ${company}`,
        `• Estimated Quantity: ${quantity}`,
        `• Destination Port/Country: ${destination}`,
        `• Preferred Terms: ${incoterm}`,
        specs ? `• Models / OEM Notes:\n${specs}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(summaryText)}`;
      const mailUrl = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(`Wholesale Footwear RFQ — ${company}`)}&body=${encodeURIComponent(summaryText)}`;

      let out = document.getElementById("quote-output");
      if (!out) {
        out = document.createElement("div");
        out.id = "quote-output";
        out.className = "quote-output";
        form.appendChild(out);
      }

      out.hidden = false;
      out.innerHTML = `
        <strong>Inquiry Ready to Send</strong>
        <p style="margin:4px 0 8px;color:var(--muted)">Review your formatted wholesale RFQ below and choose WhatsApp, Email, or Copy.</p>
        <pre id="quote-rfq-text">${escapeHtml(summaryText)}</pre>
        <div class="actions" style="margin-top:12px">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="button solid">Open in WhatsApp &#8599;</a>
          <a href="${mailUrl}" class="button ghost">Send via Email &#8599;</a>
          <button type="button" id="copy-rfq-btn" class="button ghost">Copy RFQ Text</button>
        </div>`;

      document.getElementById("copy-rfq-btn").addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(summaryText).then(() => showToast("RFQ copied to clipboard"));
        } else {
          showToast("RFQ generated above");
        }
      });
    });
  }

  // Expose utilities for catalog & detail scripts
  window.Treadlane = {
    addToCart,
    getCart,
    openDrawer,
    showToast,
    escapeHtml,
    WA_NUMBER,
    SALES_EMAIL
  };

  document.addEventListener("DOMContentLoaded", () => {
    ensureDrawerMarkup();
    initHeaderInteractions();
    initHeroStage();
    initFactoryTabs();
    initHomeFeatured();
    initQuoteForms();
    updateCartUI();
  });
})();
