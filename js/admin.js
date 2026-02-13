const STORAGE_KEY = "pp42-data";
const ADMIN_PASSWORD = "Aa13579.";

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
    const res = await fetch("../data/data.json", { cache: "no-store" });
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

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
}

function exportJson(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.json";
  a.click();
  URL.revokeObjectURL(url);
}

function parseJsonInput(value) {
  try {
    return JSON.parse(value);
  } catch (err) {
    alert("JSON formatı hatalı.");
    return null;
  }
}

function getCategoryGroups(data) {
  const campaignIds = ["favorites", "hearty", "deals", "monthly", "popular"];
  const menuIds = data.categories
    .map((c) => c.id)
    .filter((id) => !campaignIds.includes(id));

  return { campaignIds, menuIds };
}

function renderCategoryOptions(data, select, ids) {
  select.innerHTML = ids
    .map((id) => {
      const cat = data.categories.find((c) => c.id === id);
      return `<option value="${id}">${cat ? cat.name : id}</option>`;
    })
    .join("");
}

function renderItems(data, listEl, ids, onEdit) {
  const items = data.categories.filter((c) => ids.includes(c.id));
  listEl.innerHTML = items
    .map(
      (cat) => `
        <div class="admin-item">
          <div>
            <strong>${cat.name}</strong>
            <small>${cat.items.length} ürün</small>
          </div>
        </div>
        ${cat.items
          .map(
            (item, idx) => `
              <div class="admin-item">
                <div>
                  <div><strong>${item.name}</strong></div>
                  <small>${item.price}${item.oldPrice ? ` • <del>${item.oldPrice}</del>` : ""}</small>
                </div>
                <div class="admin-actions">
                  <button data-cat="${cat.id}" data-idx="${idx}" class="btn edit-btn" type="button">Düzenle</button>
                  <button data-cat="${cat.id}" data-idx="${idx}" class="btn delete-btn" type="button">Sil</button>
                </div>
              </div>
            `
          )
          .join("")}
      `
    )
    .join("");

  listEl.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const catId = btn.getAttribute("data-cat");
      const idx = Number(btn.getAttribute("data-idx"));
      onEdit(catId, idx);
    });
  });

  listEl.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const catId = btn.getAttribute("data-cat");
      const idx = Number(btn.getAttribute("data-idx"));
      const cat = data.categories.find((c) => c.id === catId);
      if (!cat) return;
      if (!confirm("Bu ürünü silmek istiyor musun?")) return;
      cat.items.splice(idx, 1);
      saveData(data);
      renderAll(data);
    });
  });
}

function fillForm(form, item, catId) {
  form.querySelector("[name='category']").value = catId;
  form.querySelector("[name='name']").value = item?.name || "";
  form.querySelector("[name='desc']").value = item?.desc || "";
  form.querySelector("[name='price']").value = item?.price || "";
  form.querySelector("[name='oldPrice']").value = item?.oldPrice || "";
  form.querySelector("[name='index']").value = item ? String(item.__index) : "";
}

function readForm(form) {
  return {
    category: form.querySelector("[name='category']").value,
    name: form.querySelector("[name='name']").value.trim(),
    desc: form.querySelector("[name='desc']").value.trim(),
    price: form.querySelector("[name='price']").value.trim(),
    oldPrice: form.querySelector("[name='oldPrice']").value.trim(),
    index: form.querySelector("[name='index']").value
  };
}

function renderAll(data) {
  const { campaignIds, menuIds } = getCategoryGroups(data);

  renderCategoryOptions(data, document.getElementById("campaign-category"), campaignIds);
  renderCategoryOptions(data, document.getElementById("menu-category"), menuIds);

  renderItems(data, document.getElementById("campaign-list"), campaignIds, (catId, idx) => {
    const cat = data.categories.find((c) => c.id === catId);
    const item = { ...cat.items[idx], __index: idx };
    fillForm(document.getElementById("campaign-form"), item, catId);
    document.getElementById("campaign-form").scrollIntoView({ behavior: "smooth" });
  });

  renderItems(data, document.getElementById("menu-list"), menuIds, (catId, idx) => {
    const cat = data.categories.find((c) => c.id === catId);
    const item = { ...cat.items[idx], __index: idx };
    fillForm(document.getElementById("menu-form"), item, catId);
    document.getElementById("menu-form").scrollIntoView({ behavior: "smooth" });
  });
}

function setupForm(formId, data) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = readForm(form);
    if (!payload.name || !payload.price) {
      alert("Ürün adı ve fiyat zorunlu.");
      return;
    }
    const cat = data.categories.find((c) => c.id === payload.category);
    if (!cat) return;

    const newItem = {
      name: payload.name,
      desc: payload.desc,
      price: payload.price,
      oldPrice: payload.oldPrice || undefined
    };

    if (payload.index !== "") {
      cat.items[Number(payload.index)] = newItem;
    } else {
      cat.items.push(newItem);
    }

    saveData(data);
    form.reset();
    renderAll(data);
  });

  form.querySelector(".reset-btn").addEventListener("click", () => {
    form.reset();
  });
}

function initActions(data) {
  document.getElementById("export-json").addEventListener("click", () => exportJson(data));

  document.getElementById("import-json").addEventListener("click", () => {
    const input = document.getElementById("json-input").value.trim();
    if (!input) return;
    const parsed = parseJsonInput(input);
    if (!parsed) return;
    saveData(parsed);
    location.reload();
  });
}

function initAuth(data) {
  const login = document.getElementById("login-card");
  const admin = document.getElementById("admin-panel");
  const form = document.getElementById("login-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = document.getElementById("admin-pass").value;
    if (pass !== ADMIN_PASSWORD) {
      alert("Şifre yanlış.");
      return;
    }
    login.style.display = "none";
    admin.style.display = "block";
    renderAll(data);
    setupForm("campaign-form", data);
    setupForm("menu-form", data);
    initActions(data);
  });
}

(async function init() {
  const data = await loadData();
  if (!data) return;
  initAuth(data);
})();
