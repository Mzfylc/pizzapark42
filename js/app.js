const STORAGE_KEY = "pp42-data";
const FOOD_IMAGES = [
  "BOL BOL (EFSANE 5 Lİ).png",
  "MANTARLI ZEYTİNLİ.png",
  "MEKSİKALI.png",
  "MİLANO.png",
  "ROMA.png",
  "TAVUKLU.png",
  "dört peynirli.png",
  "italyano.png",
  "jambonlu sucuklu.png",
  "karışık.png",
  "margarita.png",
  "park special.png",
  "sosisli mısırlı.png",
  "sucuklu.png",
  "vejeteryan.png"
];

const ASSET_IMAGES = [
  "1 Adet Büyük Boy Pizza Fırsatı.png",
  "1 Adet Orta Boy Pizza Fırsatı.png",
  "1 adet BÜYÜK BOY KARISIK karışık menü + kutu.png",
  "1 adet karışık menü + kutu.png",
  "10lu soğan halkası.png",
  "2 ORTA BOY + PATATES+LİTRE.png",
  "2 ORTA BOY + PATATES.png",
  "2 ORTA BOY FIRSATI.png",
  "2 ORTA BOY PİZZA MENÜ + LİTRE.png",
  "2 büyük boy  pizza fırsatı.png",
  "2 büyük boy +10 lu çıtır topları+litre.png",
  "2 büyük boy pizza menü + litre içecek.png",
  "3 orta boy + litre içecek.png",
  "3 orta boy + litre+ patates.png",
  "3 orta boy pizza fırsatı.png",
  "5 li mozzarella çubukları.png",
  "BOL BOL (EFSANE 5 Lİ).png",
  "COLORADA BARBEQÜ SOS.png",
  "COLORADA RANC SOS.png",
  "COLORADO GARLİS SOS.png",
  "COLORADO HOT CHİLİ SOS.png",
  "ÇITIR KUTUSU (120 gr patates 5 adet soğan halkası 5 adet nugget.png",
  "DİDİ BERGAMOT LİTRE.png",
  "DİDİ LİMON.png",
  "Didi Bergamot Kutu 330ml.png",
  "Didi Çilek Kutu 330ml.png",
  "Didi Limon Kutu 330ml.png",
  "Didi Şeftali Kutu 330ml.png",
  "MANTARLI ZEYTİNLİ.png",
  "MEKSİKALI.png",
  "MİLANO.png",
  "PİZZA BAHARATI.png",
  "ROMA.png",
  "SARIYER GAZOZ (1L).png",
  "SARIYER KOLA 1 (L).png",
  "SARIYER KUTU 33ML.png",
  "SARIYER PORTAKAL (1LT).png",
  "SARIYER PORTAKAL.png",
  "TAVUK KOVASI (5 ADET PLİÇ FLETO 5 ADETNUGGET  5 çıtır tavuk topları 5 adet pliç fleto.png",
  "TAVUKLU.png",
  "dört peynirli.png",
  "iki büyük boy pizza.png",
  "italyano.png",
  "jambonlu sucuklu.png",
  "karışık.png",
  "margarita.png",
  "orta boy patates.png",
  "ortaboy menü+kutu içecek.png",
  "park special.png",
  "patates kovası.png",
  "sosisli mısırlı.png",
  "sucuklu.png",
  "vejeteryan.png"
];

function imageSrcByIndex(idx) {
  const name = FOOD_IMAGES[idx % FOOD_IMAGES.length];
  return encodeURI(`./assets/${name}`);
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findBestImage(name) {
  if (!name) return null;
  const target = normalizeText(name);
  const directMap = [
    { key: "roma", file: "ROMA.png" },
    { key: "milano", file: "MİLANO.png" },
    { key: "meksikano", file: "MEKSİKALI.png" },
    { key: "margarita", file: "margarita.png" },
    { key: "karisik", file: "karışık.png" },
    { key: "vejeteryan", file: "vejeteryan.png" },
    { key: "italyano", file: "italyano.png" },
    { key: "mantarli zeytinli", file: "MANTARLI ZEYTİNLİ.png" },
    { key: "tavuklu", file: "TAVUKLU.png" },
    { key: "sucuklu", file: "sucuklu.png" },
    { key: "sosisli misirli", file: "sosisli mısırlı.png" },
    { key: "jambonlu sucuklu", file: "jambonlu sucuklu.png" },
    { key: "dort peynirli", file: "dört peynirli.png" },
    { key: "park special", file: "park special.png" },
    { key: "bol bol", file: "BOL BOL (EFSANE 5 Lİ).png" },
    { key: "didi bergamot", file: "Didi Bergamot Kutu 330ml.png" },
    { key: "didi seftali", file: "Didi Şeftali Kutu 330ml.png" },
    { key: "didi cilek", file: "Didi Çilek Kutu 330ml.png" },
    { key: "didi limon", file: "Didi Limon Kutu 330ml.png" },
    { key: "sariyer kola", file: "SARIYER KOLA 1 (L).png" },
    { key: "sariyer kutu kola", file: "SARIYER KUTU 33ML.png" },
    { key: "sariyer gazoz", file: "SARIYER GAZOZ (1L).png" },
    { key: "sariyer portakal", file: "SARIYER PORTAKAL.png" },
    { key: "ayran", file: "SARIYER KUTU 33ML.png" },
    { key: "su", file: "SARIYER GAZOZ (1L).png" },
    { key: "soda", file: "SARIYER GAZOZ (1L).png" },
    { key: "donut", file: "logo-placeholder.svg" },
    { key: "patates kovasi", file: "patates kovası.png" },
    { key: "patates", file: "orta boy patates.png" },
    { key: "sogan halkasi", file: "10lu soğan halkası.png" },
    { key: "nugget", file: "TAVUK KOVASI (5 ADET PLİÇ FLETO 5 ADETNUGGET  5 çıtır tavuk topları 5 adet pliç fleto.png" },
    { key: "chicken fingers", file: "TAVUK KOVASI (5 ADET PLİÇ FLETO 5 ADETNUGGET  5 çıtır tavuk topları 5 adet pliç fleto.png" },
    { key: "mozarella stick", file: "5 li mozzarella çubukları.png" },
    { key: "citir kovasi", file: "ÇITIR KUTUSU (120 gr patates 5 adet soğan halkası 5 adet nugget.png" }
  ];
  for (const entry of directMap) {
    if (target.includes(entry.key)) return entry.file;
  }
  const targetTokens = new Set(target.split(" ").filter(Boolean));
  let best = null;
  let bestScore = 0;
  ASSET_IMAGES.forEach((file) => {
    const base = file.replace(/\.[^/.]+$/, "");
    const normalized = normalizeText(base);
    const tokens = new Set(normalized.split(" ").filter(Boolean));
    let score = 0;
    targetTokens.forEach((token) => {
      if (tokens.has(token)) score += 1;
    });
    if (normalized.includes(target)) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = file;
    }
  });
  return bestScore >= 2 ? best : null;
}

function imageTag(idx, alt) {
  const match = findBestImage(alt);
  const src = match ? encodeURI(`./assets/${match}`) : "./assets/logo-placeholder.svg";
  return `<img src="${src}" alt="${alt || "Pizza"}" loading="lazy" />`;
}

async function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (err) {
      console.warn("localStorage data parse failed", err);
    }
  }

  try {
    const res = await fetch("./data/data.json", { cache: "no-store" });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn("fetch data.json failed", err);
  }

  if (window.__PP42_SEED__) {
    return window.__PP42_SEED__;
  }

  return null;
}

function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach((link) => {
    const target = link.getAttribute("href");
    if (target === path) {
      link.classList.add("active");
    }
  });
}

function setupMobileMenu() {
  const topbar = document.querySelector(".topbar-inner");
  const nav = document.querySelector(".nav");
  if (!topbar || !nav) return;

  topbar.classList.add("js-nav-ready");

  let toggle = topbar.querySelector(".menu-toggle");
  if (!toggle) {
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "menu-toggle";
    toggle.setAttribute("aria-label", "Menüyü aç");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = "<span></span><span></span><span></span>";
    topbar.insertBefore(toggle, topbar.firstChild);
  }

  const closeMenu = () => {
    topbar.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = topbar.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!topbar.contains(event.target)) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) closeMenu();
  });
}

function priceRow(item) {
  return `
    <div class="price-row">
      ${item.oldPrice ? `<span class="old-price">${item.oldPrice}</span>` : ""}
      <span class="price">${item.price}</span>
    </div>
  `;
}

function renderCoupons(data) {
  const wrap = document.getElementById("home-coupons");
  if (!wrap) return;
  wrap.innerHTML = data.coupons
    .map(
      (c) => `
        <div class="coupon">
          ${c.title}
          <small>${c.detail || "Detaylar"}</small>
        </div>
      `
    )
    .join("");
}

function renderCategoryCards(data) {
  const wrap = document.getElementById("category-cards");
  if (!wrap) return;
  const visibleCategories = data.categories.filter((cat) => cat.id !== "small");
  const icons = {
    favorites: "🔥",
    hearty: "🍕",
    deals: "💸",
    monthly: "⭐",
    popular: "👍",
    small: "🍕",
    medium: "🍕",
    large: "🍕",
    desserts: "🍩",
    crispy: "🍟",
    drinks: "🥤"
  };
  wrap.innerHTML = visibleCategories
    .map(
      (cat) => `
        <a class="category-card" href="menu.html#${cat.id}">
          <div class="category-icon">${icons[cat.id] || "🍕"}</div>
          ${cat.name}
          <span>${cat.items.length} ürün</span>
        </a>
      `
    )
    .join("");
}

function renderStats(data) {
  const wrap = document.getElementById("stats-grid");
  if (!wrap || !data.stats) return;
  wrap.innerHTML = data.stats
    .map(
      (stat) => `
        <div class="stat-card" data-count="${stat.value}">
          ${stat.value}
          <span>${stat.label}</span>
        </div>
      `
    )
    .join("");
}

function renderTestimonials(data) {
  const wrap = document.getElementById("testimonials-grid");
  if (!wrap || !data.testimonials) return;
  wrap.innerHTML = data.testimonials
    .map((t) => {
      const stars = "★".repeat(t.rating || 5);
      return `
        <div class="testimonial">
          <div class="stars">${stars}</div>
          <div class="desc">"${t.comment}"</div>
          <div class="name">${t.name}</div>
        </div>
      `;
    })
    .join("");
}

function renderP2GProducts(data) {
  const wrap = document.getElementById("p2g-products");
  if (!wrap) return;
  const mediumItems = data.categories.find((c) => c.id === "medium")?.items || [];
  const largeItems = data.categories.find((c) => c.id === "large")?.items || [];

  const cleanName = (value) => value.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const findByKeyword = (list, keyword) =>
    list.find((item) => normalizeText(cleanName(item.name)).includes(normalizeText(keyword)));

  const targetPizzas = [
    { title: "Sucuklu", key: "sucuklu pizza" },
    { title: "Sosisli Mısırlı", key: "sosisli mısırlı pizza", mediumKey: "sosisli pizza" },
    { title: "Tavuklu", key: "çıtır tavuk pizza" },
    { title: "Margarita", key: "margarita pizza" },
    { title: "Dört Peynirli", key: "dört peynirli pizza" },
    { title: "İtalyano", key: "italyano pizza" },
    { title: "Park Special", key: "park special pizza" },
    { title: "Vejeteryan", key: "vejetaryan pizza" },
    { title: "Bol Bol", key: "karışık pizza" },
    { title: "Roma", key: "roma pizza" },
    { title: "Milano", key: "milano pizza" },
    { title: "Mantarlı Zeytinli", key: "vejetaryan pizza" },
    { title: "Jambonlu Sucuklu", key: "jambonlu sucuklu pizza" },
    { title: "Karışık", key: "karışık pizza" }
  ];

  const pizzas = targetPizzas
    .map((pizza) => {
      const medium = findByKeyword(mediumItems, pizza.mediumKey || pizza.key);
      const large = findByKeyword(largeItems, pizza.key);
      if (!medium && !large) return null;
      return {
        displayName: pizza.title,
        imageName: `${pizza.title} Pizza`,
        medium,
        large,
        fallbackDesc: medium?.desc || large?.desc || ""
      };
    })
    .filter(Boolean);

  wrap.innerHTML = pizzas
    .map((pizza, idx) => {
      const initial = pizza.medium || pizza.large;
      const mediumName = pizza.medium?.name || "";
      const mediumPrice = pizza.medium?.price || "";
      const largeName = pizza.large?.name || "";
      const largePrice = pizza.large?.price || "";
      return `
        <div class="p2g-product-card">
          ${imageTag(idx, pizza.imageName)}
          <div class="title">${pizza.displayName}</div>
          <div class="desc">${pizza.fallbackDesc}</div>
          <div class="cta">
            <div class="home-size-wrap">
              <select class="modal-select home-size-select"
                data-medium-name="${mediumName}"
                data-medium-price="${mediumPrice}"
                data-large-name="${largeName}"
                data-large-price="${largePrice}">
                ${pizza.medium ? `<option value="medium">Orta Boy</option>` : ""}
                ${pizza.large ? `<option value="large" ${pizza.medium ? "" : "selected"}>Büyük Boy</option>` : ""}
              </select>
              <div class="price-row">
                <span class="price home-size-price">${initial?.price || ""}</span>
              </div>
            </div>
            <button class="btn-outline js-open-modal home-add-btn" type="button" data-item-name="${initial?.name || ""}">
              Ürünü İncele
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  if (!wrap.dataset.sizeBound) {
    wrap.addEventListener("change", (event) => {
      const select = event.target.closest(".home-size-select");
      if (!select) return;
      const card = select.closest(".p2g-product-card");
      if (!card) return;
      const isLarge = select.value === "large";
      const selectedName = isLarge ? select.dataset.largeName : select.dataset.mediumName;
      const selectedPrice = isLarge ? select.dataset.largePrice : select.dataset.mediumPrice;
      const priceEl = card.querySelector(".home-size-price");
      const buttonEl = card.querySelector(".home-add-btn");
      if (priceEl) priceEl.textContent = selectedPrice || "";
      if (buttonEl) buttonEl.setAttribute("data-item-name", selectedName || "");
    });
    wrap.dataset.sizeBound = "1";
  }
}

function renderP2GIngredients() {
  const wrap = document.getElementById("p2g-ingredients");
  if (!wrap) return;
  const items = [
    "Mozzarella",
    "Kaşar",
    "Sucuk",
    "Pepperoni",
    "Mantar",
    "Zeytin",
    "Mısır",
    "Biber",
    "Soğan",
    "Tavuk"
  ];
  wrap.innerHTML = items.map((item) => `<span>${item}</span>`).join("");
}

function renderP2GCampaigns(data) {
  const wrap = document.getElementById("p2g-campaigns");
  if (!wrap) return;
  const deals = data.categories.find((c) => c.id === "deals")?.items || data.topPicks || [];
  wrap.innerHTML = deals
    .slice(0, 4)
    .map(
      (item, idx) => `
        <div class="p2g-campaign-card">
          ${imageTag(idx + 3, item.name)}
          <div class="title">${item.name}</div>
          <div class="desc">${item.desc || ""}</div>
          ${priceRow(item)}
          <div class="cta">
            <span class="tag">Sınırlı Süre</span>
            <button class="btn-outline js-open-modal" type="button" data-item-name="${item.name}">
              Sepete Ekle
            </button>
          </div>
        </div>
      `
    )
    .join("");
}

function renderP2GTestimonials(data) {
  const wrap = document.getElementById("p2g-testimonials");
  if (!wrap || !data.testimonials) return;
  wrap.innerHTML = data.testimonials
    .map((t) => {
      const stars = "★".repeat(t.rating || 5);
      return `
        <div class="testimonial">
          <div class="stars">${stars}</div>
          <div class="desc">"${t.comment}"</div>
          <div class="name">${t.name}</div>
        </div>
      `;
    })
    .join("");
}

function renderMenuQuick(data) {
  const wrap = document.getElementById("menu-quick");
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="menu-quick-card">Teslimat<span>${data.store.deliveryTime}</span></div>
    <div class="menu-quick-card">Min. Tutar<span>${data.store.minOrder}</span></div>
    <div class="menu-quick-card">Çalışma Saatleri<span>${data.store.workingHours}</span></div>
  `;
}

function renderMenuChips(data) {
  const wrap = document.getElementById("menu-chips");
  if (!wrap) return;
  const visibleCategories = data.categories.filter((cat) => cat.id !== "small");
  wrap.innerHTML = visibleCategories
    .map((cat) => `<a class="menu-chip" href="#${cat.id}">${cat.name}</a>`)
    .join("");
}

function renderCampaignChips() {
  const wrap = document.getElementById("campaign-chips");
  if (!wrap) return;
  const chips = ["Aylık Menüler", "Haftalık Fırsatlar", "Aile Setleri", "İndirim Kuponları"];
  wrap.innerHTML = chips.map((chip) => `<span class="campaign-chip">${chip}</span>`).join("");
}

function renderCampaignFeature(data) {
  const title = document.getElementById("campaign-feature-title");
  const desc = document.getElementById("campaign-feature-desc");
  const btn = document.getElementById("campaign-feature-btn");
  const deals = data.categories.find((c) => c.id === "deals")?.items || data.topPicks || [];
  const feature = deals[0];
  if (title && feature) title.textContent = feature.name;
  if (desc && feature) desc.textContent = feature.desc || "Sınırlı süreli fırsat menüleri.";
  if (btn) btn.setAttribute("href", data.brand.orderUrl);
}

function renderTopPicks(data) {
  const wrap = document.getElementById("home-top-picks");
  if (!wrap) return;
  wrap.innerHTML = data.topPicks
    .map(
      (item, idx) => `
        <div class="highlight">
          <div class="card-media">${imageTag(idx, item.name)}</div>
          <div class="title">${item.name}</div>
          <div class="desc">${item.desc || ""}</div>
          ${priceRow(item)}
        </div>
      `
    )
    .join("");
}

function renderCategorySidebar(data) {
  const list = document.getElementById("category-list");
  if (!list) return;
  const visibleCategories = data.categories.filter((cat) => cat.id !== "small");
  list.innerHTML = visibleCategories
    .map(
      (cat, idx) => `
        <a class="category-link ${idx === 0 ? "active" : ""}" href="#${cat.id}">${cat.name}</a>
      `
    )
    .join("");

  const links = Array.from(list.querySelectorAll("a"));
  window.addEventListener("scroll", () => {
    let current = 0;
    visibleCategories.forEach((cat, idx) => {
      const el = document.getElementById(cat.id);
      if (el && el.getBoundingClientRect().top <= 140) {
        current = idx;
      }
    });
    links.forEach((link, idx) => {
      link.classList.toggle("active", idx === current);
    });
  });
}

function renderCategories(data, targetId) {
  const wrap = document.getElementById(targetId);
  if (!wrap) return;
  const visibleCategories = data.categories.filter((cat) => cat.id !== "small");

  wrap.innerHTML = visibleCategories
    .map(
      (cat, catIdx) => `
        <section id="${cat.id}" class="section">
          <div class="section-title">
            <h2>${cat.name}</h2>
            <span class="tag">${cat.items.length} Ürün</span>
          </div>
          <div class="cards">
            ${cat.items
              .map(
                (item, itemIdx) => `
                  <div class="card">
                    <div class="card-media">${imageTag(catIdx * 6 + itemIdx, item.name)}</div>
                    <div class="title">${item.name}</div>
                    <div class="desc">${item.desc || ""}</div>
                    ${priceRow(item)}
                    <div class="cta">
                      <span class="tag">Sepette Ücretsiz, 600 TL Üzerine</span>
                      <button class="btn-outline js-open-modal" type="button" data-item-name="${item.name}">
                        Sepete Ekle
                      </button>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function renderKampanyalar(data) {
  const wrap = document.getElementById("campaigns-grid");
  if (!wrap) return;

  const monthly = data.categories.find((c) => c.id === "monthly");
  const deals = data.categories.find((c) => c.id === "deals");
  const favs = data.categories.find((c) => c.id === "favorites");

  const all = [
    ...(monthly ? monthly.items : []),
    ...(deals ? deals.items : []),
    ...(favs ? favs.items.slice(0, 6) : [])
  ];

  wrap.innerHTML = all
    .map(
      (item, idx) => `
        <div class="card">
          <div class="card-media">${imageTag(idx + 2, item.name)}</div>
          <div class="title">${item.name}</div>
          <div class="desc">${item.desc || ""}</div>
          ${priceRow(item)}
          <div class="cta">
            <span class="tag">Sınırlı Süre</span>
            <button class="btn-outline js-open-modal" type="button" data-item-name="${item.name}">
              Sepete Ekle
            </button>
          </div>
        </div>
      `
    )
    .join("");
}

function renderIletisim(data) {
  const wrap = document.getElementById("contact-cards");
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="card">
      <div class="title">Adres</div>
      <div class="desc">${data.store.address}</div>
    </div>
    <div class="card">
      <div class="title">Telefon</div>
      <div class="desc">${data.brand.phone}</div>
    </div>
    <div class="card">
      <div class="title">WhatsApp</div>
      <div class="desc">${data.brand.whatsapp || data.brand.phone}</div>
    </div>
    <div class="card">
      <div class="title">Çalışma Saatleri</div>
      <div class="desc">${data.store.workingHours}</div>
    </div>
    <div class="card">
      <div class="title">Teslimat</div>
      <div class="desc">Min. Tutar: ${data.store.minOrder} • ${data.store.deliveryTime}</div>
    </div>
  `;

  const quick = document.getElementById("contact-quick");
  if (quick) {
    quick.innerHTML = `
      <div class="contact-quick-item">Telefon<span>${data.brand.phone}</span></div>
      <div class="contact-quick-item">WhatsApp<span>${data.brand.whatsapp || data.brand.phone}</span></div>
      <div class="contact-quick-item">Adres<span>${data.store.address}</span></div>
      <div class="contact-quick-item">Teslimat<span>${data.store.deliveryTime}</span></div>
      <div class="contact-quick-item">Min. Tutar<span>${data.store.minOrder}</span></div>
    `;
  }

  const mapAddress = document.getElementById("map-address");
  if (mapAddress) mapAddress.textContent = data.store.address;
  const mapPhone = document.getElementById("map-phone");
  if (mapPhone) mapPhone.textContent = data.brand.phone;
  const mapHours = document.getElementById("map-hours");
  if (mapHours) mapHours.textContent = data.store.workingHours;
  const mapOrder = document.getElementById("map-order-btn");
  if (mapOrder) mapOrder.setAttribute("href", data.brand.orderUrl);
  const mapWhatsapp = document.getElementById("map-whatsapp");
  if (mapWhatsapp) mapWhatsapp.textContent = data.brand.whatsapp || data.brand.phone;
  const mapFrame = document.getElementById("map-frame");
  if (mapFrame) {
    const q = encodeURIComponent(data.store.address);
    mapFrame.setAttribute("src", `https://www.google.com/maps?q=${q}&output=embed`);
  }
}

function renderHero(data) {
  const title = document.getElementById("hero-title");
  const subtitle = document.getElementById("hero-subtitle");
  const cta = document.getElementById("hero-cta");
  const phonePill = document.getElementById("phone-pill");
  const store = document.getElementById("store-badges");
  const dots = document.getElementById("slider-dots");
  const orderCta = document.getElementById("cta-order");
  const orderBtn = document.getElementById("p2g-order-btn");
  const orderPhone = document.getElementById("p2g-phone");
  const heroImage = document.getElementById("hero-image");
  const heroThumbs = document.getElementById("hero-thumbs");
  const heroBg = document.getElementById("hero-bg");
  const heroFeatures = document.getElementById("hero-feature-list");

  const banners = data.brand.banners || [
    { title: data.brand.heroTitle, subtitle: data.brand.heroSubtitle, cta: data.brand.heroCta }
  ];

  let current = 0;
  function renderBanner(idx) {
    const banner = banners[idx];
    if (title) {
      if (banner.title && banner.title.includes("<br")) {
        title.innerHTML = banner.title;
      } else {
        title.textContent = banner.title;
      }
    }
    if (subtitle) subtitle.textContent = banner.subtitle;
    if (cta) {
      cta.textContent = banner.cta || data.brand.heroCta;
      cta.setAttribute("href", "menu.html");
    }
    if (dots) {
      dots.innerHTML = banners
        .map((_, i) => `<span class="slider-dot ${i === idx ? "active" : ""}"></span>`)
        .join("");
    }
    if (heroBg) {
      const bg = banner.bg ? encodeURI(`./assets/${banner.bg}`) : "";
      heroBg.style.backgroundImage = bg ? `url("${bg}")` : "";
    }
    if (heroFeatures) {
      const list = banner.features || [];
      heroFeatures.innerHTML = list.map((item) => `<span>${item}</span>`).join("");
    }
  }

  if (title || subtitle || cta || dots) {
    renderBanner(current);
    if (banners.length > 1) {
      setInterval(() => {
        current = (current + 1) % banners.length;
        renderBanner(current);
      }, 4500);
    }
  }

  if (phonePill) phonePill.textContent = data.brand.phone;
  if (orderCta) orderCta.setAttribute("href", "menu.html");
  if (orderBtn) orderBtn.setAttribute("href", data.brand.orderUrl);
  if (orderPhone) orderPhone.textContent = data.brand.phone;

  if (store) {
    const rating = data.store.rating || "4.8";
    const happyCustomers = data.store.happyCustomers || "2650+";
    store.innerHTML = `
      <div class="badge-card">${rating} (${happyCustomers})<span>Mutlu Müşteri</span></div>
      <div class="badge-card">${data.store.minOrder}<span>Min. Tutar</span></div>
      <div class="badge-card">${data.store.deliveryTime}<span>Teslimat</span></div>
      <div class="badge-card">${data.store.workingHours}<span>Çalışma Saatleri</span></div>
    `;
  }

  if (heroImage) {
    heroImage.src = imageSrcByIndex(0);
  }

  if (heroThumbs) {
    heroThumbs.innerHTML = [1, 2, 3, 4]
      .map((i) => imageTag(i, "Pizza Park 42"))
      .join("");
  }
}

function renderFooter(data) {
  const el = document.getElementById("footer-brand");
  if (el) {
    el.textContent = data.brand.name;
  }
  const phone = document.getElementById("footer-phone");
  if (phone) {
    phone.textContent = data.brand.phone;
  }
  const address = document.getElementById("footer-address");
  if (address) {
    address.textContent = data.store.address;
  }
}

function setupRevealAnimations() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => observer.observe(el));
}

function setupCountUp() {
  const stats = document.querySelectorAll(".stat-card[data-count]");
  if (!stats.length) return;

  const animate = (el) => {
    const raw = el.getAttribute("data-count") || "0";
    const numeric = parseFloat(raw.replace(/[^\d.]/g, ""));
    if (Number.isNaN(numeric)) return;
    const suffix = raw.replace(/[\d.\s]/g, "");
    const hasDecimal = raw.includes(".");
    const duration = 900;
    const start = performance.now();
    const from = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = from + (numeric - from) * progress;
      const value = hasDecimal ? current.toFixed(1) : Math.floor(current);
      el.firstChild.textContent = `${value}${suffix ? ` ${suffix}` : ""}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  stats.forEach((el) => observer.observe(el));
}

function setupSelectionModal(data) {
  if (document.getElementById("selection-modal")) return;

  const mediumItems = data.categories.find((c) => c.id === "medium")?.items || [];
  const largeItems = data.categories.find((c) => c.id === "large")?.items || [];
  const allowedPizzaNames = [
    "sucuklu pizza",
    "sosisli pizza",
    "sosisli mısırlı pizza",
    "çıtır tavuk pizza",
    "margarita pizza",
    "dört peynirli pizza",
    "italyano pizza",
    "park special pizza",
    "vejetaryan pizza",
    "karışık pizza",
    "roma pizza",
    "milano pizza",
    "jambonlu sucuklu pizza"
  ];
  const isAllowedPizza = (name) => {
    const normalized = normalizeText((name || "").replace(/\s*\(.*?\)\s*/g, " "));
    return allowedPizzaNames.some((p) => normalized.includes(normalizeText(p)));
  };
  const mediumPizzaOptions = mediumItems.filter((item) => isAllowedPizza(item.name));
  const largePizzaOptions = largeItems.filter((item) => isAllowedPizza(item.name));
  const drinkItems = data.categories.find((c) => c.id === "drinks")?.items || [];
  const dessertItems = data.categories.find((c) => c.id === "desserts")?.items || [];
  const crispyItems = data.categories.find((c) => c.id === "crispy")?.items || [];
  const allItems = data.categories.flatMap((c) => c.items);
  const priceByName = new Map(
    allItems.map((item) => [item.name, parseFloat(String(item.price || "").replace(/[^\d.]/g, "")) || 0])
  );
  const cart = [];

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.id = "selection-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal-panel">
      <button class="modal-close" type="button" data-close>&times;</button>
      <div class="modal-header">
        <span class="p2g-eyebrow">Ürün Detayları</span>
      </div>
      <div class="modal-hero">
        <div class="modal-thumb" id="modal-thumb"></div>
        <div class="modal-hero-info">
          <h3 id="modal-title">Seçimli Menü</h3>
          <p id="modal-desc">Seçeceğiniz ürünler.</p>
          <div class="modal-price" id="modal-price"></div>
        </div>
      </div>
      <div class="modal-body" id="modal-dynamic"></div>
      <div class="modal-footer">
        <div class="modal-qty">
          <select id="modal-qty">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
        <div class="modal-total">
          <div>Toplam</div>
          <strong id="modal-total">0 TL</strong>
        </div>
        <div class="modal-actions">
          <button class="btn btn-outline" type="button">Hızlı Sipariş</button>
          <button class="btn" id="modal-confirm" type="button">Sepete Ekle</button>
        </div>
      </div>
      <div class="modal-error" id="modal-error"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const dynamic = modal.querySelector("#modal-dynamic");
  const errorEl = modal.querySelector("#modal-error");
  const titleEl = modal.querySelector("#modal-title");
  const descEl = modal.querySelector("#modal-desc");
  const priceEl = modal.querySelector("#modal-price");
  const totalEl = modal.querySelector("#modal-total");
  const thumbEl = modal.querySelector("#modal-thumb");
  const qtySelect = modal.querySelector("#modal-qty");

  const cartModal = document.createElement("div");
  cartModal.className = "modal";
  cartModal.id = "cart-modal";
  cartModal.setAttribute("aria-hidden", "true");
  cartModal.innerHTML = `
    <div class="modal-backdrop" data-cart-close></div>
    <div class="modal-panel">
      <button class="modal-close" type="button" data-cart-close>&times;</button>
      <div class="modal-header">
        <span class="p2g-eyebrow">Sepet</span>
      </div>
      <div class="modal-body">
        <div id="cart-list"></div>
        <div class="modal-total-line">
          <span>Toplam</span>
          <strong id="cart-total">0 TL</strong>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" type="button" data-cart-close>Alışverişe Devam</button>
        <button class="btn" id="cart-confirm" type="button">Siparişi Onayla</button>
      </div>
    </div>
  `;
  document.body.appendChild(cartModal);

  const cartButton = document.createElement("button");
  cartButton.className = "cart-fab";
  cartButton.type = "button";
  cartButton.innerHTML = `Sepet <span id="cart-count">0</span>`;
  document.body.appendChild(cartButton);

  const cartList = cartModal.querySelector("#cart-list");
  const cartTotalEl = cartModal.querySelector("#cart-total");
  const cartCountEl = cartButton.querySelector("#cart-count");

  const findItemByName = (name) => {
    const all = data.categories.flatMap((c) => c.items);
    return all.find((item) => item.name === name);
  };

  const buildSelect = (options, placeholder, required = false) => {
    const reqAttr = required ? "data-required=\"true\"" : "";
    const opts = [
      `<option value="">${placeholder}</option>`,
      `<option value="none">İstemiyorum</option>`,
      ...options.map((opt) => `<option value="${opt.name}">${opt.name}</option>`)
    ];
    return `<select class="modal-select" ${reqAttr}>${opts.join("")}</select>`;
  };

  const extraPriceForSelection = (menuItem, rowLabel, selectedName) => {
    if (!selectedName || selectedName === "none") return 0;
    const selectedPrice = priceByName.get(selectedName) || 0;
    if (!selectedPrice) return 0;

    const label = normalizeText(rowLabel || "");
    const desc = normalizeText(`${menuItem?.name || ""} ${menuItem?.desc || ""}`);

    if (label.includes("pizza secimi") || label.includes("hamur tipi")) return 0;

    if (label.includes("icecek")) {
      return /(icecek|kola|gazoz|ayran|litre)/.test(desc) ? 0 : selectedPrice;
    }

    if (label.includes("citir")) {
      return /(citir|patates|sogan|nugget|mozarella|parmak)/.test(desc) ? 0 : selectedPrice;
    }

    if (label.includes("tatli")) {
      return /tatli/.test(desc) ? 0 : selectedPrice;
    }

    if (label.includes("sos secimi")) return 0;
    return selectedPrice;
  };

  const buildModalContent = (itemName) => {
    const item = findItemByName(itemName) || {};
    const match = itemName?.match(/(\d+)\s*(?:Adet|Orta|Büyük|Küçük|Pizza|Boy)?/i);
    const parsed = match ? parseInt(match[1], 10) : itemName?.includes("Pizza") ? 1 : 0;
    const pizzaCount = parsed >= 1 && parsed <= 6 ? parsed : 1;
    const needsPizza = itemName?.toLowerCase().includes("pizza");
    const litreDrink = /l\.|litre/i.test(itemName || "");
    const drinkLabel = litreDrink ? "İçecek Seçimi Litre" : "İçecek Seçimi";
    const lowerName = (itemName || "").toLowerCase();
    const isLargeMenu = lowerName.includes("büyük");
    const isMediumMenu = lowerName.includes("orta");
    const pizzaOptions = isLargeMenu ? largePizzaOptions : isMediumMenu ? mediumPizzaOptions : mediumPizzaOptions;

    if (thumbEl) {
      thumbEl.innerHTML = itemName ? imageTag(0, itemName) : "";
    }
    if (titleEl) titleEl.textContent = itemName || "Ürün Detayları";
    if (descEl) descEl.textContent = item.desc || "Seçeceğiniz ürünler.";
    if (priceEl) priceEl.textContent = item.price || "";
    if (totalEl) totalEl.textContent = item.price || "0 TL";

    let html = "";
    if (needsPizza) {
      for (let i = 1; i <= pizzaCount; i += 1) {
        html += `
          <div class="modal-row">
            <div class="modal-row-head">
              <span>${i}.PIZZA SEÇİMİ</span>
              <span class="badge-required">Zorunlu</span>
            </div>
            ${buildSelect(pizzaOptions, `${i}.PIZZA SEÇİMİ`, true)}
          </div>
          <div class="modal-row">
            <div class="modal-row-head">
              <span>Hamur Tipi</span>
              <span class="badge-required">Zorunlu</span>
            </div>
            <select class="modal-select" data-required="true">
              <option value="">Hamur Tipi</option>
              <option value="ince">İnce</option>
              <option value="kalin">Kalın</option>
            </select>
          </div>
        `;
      }
    }

    if (itemName?.toLowerCase().includes("karışık") && pizzaCount === 1) {
      html += `
        <div class="modal-row">
          <div class="modal-row-head">
            <span>Malzemeler</span>
          </div>
          <div class="modal-chips">
            <span>Özel Pizza Sosu</span>
            <span>Mozzarella Peyniri</span>
            <span>Sucuk</span>
            <span>Sosis</span>
            <span>Mısır</span>
            <span>Renkli Biber</span>
            <span>Zeytin</span>
            <span>Mantar</span>
          </div>
        </div>
      `;
    }

    html += `
      <div class="modal-row">
        <div class="modal-row-head">
          <span>${drinkLabel}</span>
          <span class="badge-required">Zorunlu</span>
        </div>
        ${buildSelect(drinkItems, drinkLabel, true)}
      </div>
      <div class="modal-row">
        <div class="modal-row-head">
          <span>Extra Çıtır Lezzet Seçimi</span>
          <span class="badge-required">Zorunlu</span>
        </div>
        ${buildSelect(crispyItems, "Extra Çıtır Lezzet Seçimi", true)}
      </div>
      <div class="modal-row">
        <div class="modal-row-head">
          <span>Tatlı Seçimi</span>
        </div>
        ${buildSelect(dessertItems, "Tatlı Seçimi")}
      </div>
      <div class="modal-row">
        <div class="modal-row-head">
          <span>Sos Seçimi</span>
          <span class="badge-required">Zorunlu</span>
        </div>
        <select class="modal-select" data-required="true">
          <option value="">Sos Seçimi</option>
          <option value="bbq">BBQ</option>
          <option value="ranch">Ranch</option>
          <option value="aci">Acı Sos</option>
        </select>
      </div>
    `;

    return html;
  };

  const parsePrice = (value) => {
    if (!value) return 0;
    const number = parseFloat(value.replace(/[^\d.]/g, ""));
    return Number.isNaN(number) ? 0 : number;
  };

  const formatPrice = (value) => `${value.toFixed(0)} TL`;

  const calculateUnitPrice = () => {
    const currentItem = findItemByName(titleEl.textContent || "");
    const base = parsePrice(priceEl.textContent || "0 TL");
    let extra = 0;
    dynamic.querySelectorAll(".modal-row").forEach((row) => {
      const labelEl = row.querySelector(".modal-row-head span");
      const selectEl = row.querySelector("select");
      if (!labelEl || !selectEl) return;
      extra += extraPriceForSelection(currentItem, labelEl.textContent, selectEl.value);
    });
    return base + extra;
  };

  const updateModalTotal = () => {
    const qty = qtySelect ? parseInt(qtySelect.value, 10) || 1 : 1;
    const unit = calculateUnitPrice();
    totalEl.textContent = formatPrice(unit * qty);
  };

  const collectSelections = () => {
    const selections = [];
    dynamic.querySelectorAll(".modal-row").forEach((row) => {
      const label = row.querySelector(".modal-row-head span");
      const select = row.querySelector("select");
      if (label && select) {
        selections.push(`${label.textContent}: ${select.value || "-"}`);
      }
    });
    dynamic.querySelectorAll(".modal-side-item input:checked").forEach((input) => {
      selections.push(`Yanında: ${input.value}`);
    });
    return selections;
  };

  const updateCartUI = () => {
    cartCountEl.textContent = String(cart.length);
    cartList.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <div>
              <strong>${item.name}</strong>
              <div class="cart-meta">${item.notes.join(" • ")}</div>
            </div>
            <div class="cart-price">${item.price}</div>
          </div>
        `
      )
      .join("");
    const total = cart.reduce((sum, item) => sum + parsePrice(item.price), 0);
    cartTotalEl.textContent = formatPrice(total);
  };

  const openModal = (itemName) => {
    dynamic.innerHTML = buildModalContent(itemName);
    errorEl.textContent = "";
    if (qtySelect) qtySelect.value = "1";
    updateModalTotal();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".js-open-modal");
    if (trigger) {
      event.preventDefault();
      openModal(trigger.getAttribute("data-item-name"));
      return;
    }
    if (event.target.closest("[data-close]")) {
      closeModal();
    }
  });

  modal.querySelector("#modal-confirm").addEventListener("click", () => {
    const requiredSelects = modal.querySelectorAll(".modal-select[data-required=\"true\"]");
    for (const select of requiredSelects) {
      if (!select.value) {
        errorEl.textContent = "Lütfen zorunlu alanları doldur.";
        return;
      }
    }
    errorEl.textContent = "";
    const name = titleEl.textContent || "Ürün";
    const price = formatPrice(calculateUnitPrice());
    const qty = qtySelect ? parseInt(qtySelect.value, 10) : 1;
    const notes = collectSelections();
    for (let i = 0; i < qty; i += 1) {
      cart.push({ name, price, notes });
    }
    updateCartUI();
    cartModal.classList.add("is-open");
    cartModal.setAttribute("aria-hidden", "false");
    closeModal();
  });

  cartButton.addEventListener("click", () => {
    cartModal.classList.add("is-open");
    cartModal.setAttribute("aria-hidden", "false");
  });

  cartModal.addEventListener("click", (event) => {
    if (event.target.closest("[data-cart-close]")) {
      cartModal.classList.remove("is-open");
      cartModal.setAttribute("aria-hidden", "true");
    }
  });

  const buildWhatsAppMessage = () => {
    const lines = ["Merhaba, sipariş vermek istiyorum:"];
    cart.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.name} - ${item.price}`);
      if (item.notes.length) lines.push(`   ${item.notes.join(" | ")}`);
    });
    const total = cart.reduce((sum, item) => sum + parsePrice(item.price), 0);
    lines.push(`Toplam: ${formatPrice(total)}`);
    return lines.join("\n");
  };

  cartModal.querySelector("#cart-confirm").addEventListener("click", () => {
    const phone = data.brand.whatsapp || data.brand.phone || "";
    const msg = encodeURIComponent(buildWhatsAppMessage());
    const url = `https://wa.me/${phone.replace(/[^\d]/g, "")}?text=${msg}`;
    window.open(url, "_blank");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
    if (event.key === "Escape" && cartModal.classList.contains("is-open")) {
      cartModal.classList.remove("is-open");
      cartModal.setAttribute("aria-hidden", "true");
    }
  });

  modal.addEventListener("change", (event) => {
    if (event.target.matches("select")) {
      updateModalTotal();
    }
  });
}

(function addRevealClasses() {
  const selectors = [
    ".hero-content",
    ".hero-media",
    ".p2g-cat-card",
    ".stat-card",
    ".p2g-product-card",
    ".p2g-build-grid > div",
    ".p2g-franchise-grid > div",
    ".p2g-campaign-card",
    ".testimonial",
    ".p2g-blog-card",
    ".p2g-order-card",
    ".contact-hero-inner > div",
    ".contact-quick-item",
    ".contact-form",
    ".map-card",
    ".menu-hero-inner > div",
    ".menu-quick-card",
    ".menu-chip",
    ".campaign-hero-inner > div",
    ".campaign-chip",
    ".campaign-feature-card"
  ];
  selectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
        if (selector === ".hero-content" || selector === ".hero-media") {
          el.classList.add("is-visible");
        }
        if (idx % 3 === 1) el.classList.add("reveal-delay-1");
        if (idx % 3 === 2) el.classList.add("reveal-delay-2");
      }
    });
  });
})();

(async function init() {
  setupMobileMenu();
  setActiveNav();
  const data = await loadData();
  if (!data) return;

  renderHero(data);
  renderCoupons(data);
  renderCategoryCards(data);
  renderStats(data);
  renderTopPicks(data);
  renderCategorySidebar(data);
  renderCategories(data, "menu-sections");
  renderKampanyalar(data);
  renderTestimonials(data);
  renderP2GProducts(data);
  renderP2GIngredients();
  renderP2GCampaigns(data);
  renderP2GTestimonials(data);
  renderIletisim(data);
  renderMenuQuick(data);
  renderMenuChips(data);
  renderCampaignChips();
  renderCampaignFeature(data);
  renderFooter(data);

  setupRevealAnimations();
  setupCountUp();
  setupSelectionModal(data);
})();
