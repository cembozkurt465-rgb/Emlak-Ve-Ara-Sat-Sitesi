(() => {
  let listings = JSON.parse(localStorage.getItem("vitrin360_listings")) || [...INITIAL_LISTINGS];
  let favorites = new Set(JSON.parse(localStorage.getItem("vitrin360_favorites")) || []);

  const state = {
    category: "all",
    subType: "all",
    city: "all",
    sort: "featured",
    search: "",
    onlyFavorites: false,
    viewMode: "grid"
  };

  // DOM Elemanları
  const container = document.getElementById("listingsContainer");
  const emptyState = document.getElementById("emptyState");
  const resultsInfo = document.getElementById("resultsInfo");
  const resetAllFiltersBtn = document.getElementById("resetAllFiltersBtn");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const favFilterBtn = document.getElementById("favFilterBtn");
  const favCountBadge = document.getElementById("favCountBadge");
  const subTypeFilter = document.getElementById("subTypeFilter");
  const cityFilter = document.getElementById("cityFilter");
  const sortSelect = document.getElementById("sortSelect");
  const gridViewBtn = document.getElementById("gridViewBtn");
  const listViewBtn = document.getElementById("listViewBtn");

  // Modallar
  const detailModal = document.getElementById("detailModal");
  const detailModalContent = document.getElementById("detailModalContent");
  const closeDetailModal = document.getElementById("closeDetailModal");

  const newListingModal = document.getElementById("newListingModal");
  const openNewListingBtn = document.getElementById("openNewListingBtn");
  const closeNewModal = document.getElementById("closeNewModal");
  const cancelNewModal = document.getElementById("cancelNewModal");
  const newListingForm = document.getElementById("newListingForm");

  function formatPrice(val) {
    return new Intl.NumberFormat("tr-TR").format(val) + " ₺";
  }

  function showToast(message) {
    const toastContainer = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function updateCounters() {
    const vasitaCount = listings.filter((x) => x.category === "vasita").length;
    const emlakCount = listings.filter((x) => x.category === "emlak").length;
    document.getElementById("countAll").textContent = listings.length;
    document.getElementById("countVasita").textContent = vasitaCount;
    document.getElementById("countEmlak").textContent = emlakCount;
    document.getElementById("totalListingsStat").textContent = listings.length;
    favCountBadge.textContent = favorites.size;
  }

  function toggleFavorite(id, event) {
    if (event) event.stopPropagation();
    if (favorites.has(id)) {
      favorites.delete(id);
      showToast("İlan favorilerden çıkarıldı.");
    } else {
      favorites.add(id);
      showToast("İlan favorilerinize eklendi.");
    }
    localStorage.setItem("vitrin360_favorites", JSON.stringify([...favorites]));
    updateCounters();
    renderListings();
  }

  function getFilteredListings() {
    let filtered = listings.filter((item) => {
      if (state.onlyFavorites && !favorites.has(item.id)) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.subType !== "all" && item.subType !== state.subType) return false;
      if (state.city !== "all" && item.city !== state.city) return false;
      if (state.search.trim() !== "") {
        const q = state.search.toLowerCase();
        const hay = `${item.title} ${item.location} ${item.subType} ${item.chips.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sort === "newest") {
      filtered.sort((a, b) => b.id - a.id);
    } else {
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return filtered;
  }

  function renderListings() {
    const items = getFilteredListings();
    container.className = `listings-grid ${state.viewMode === "list" ? "list-mode" : ""}`;

    const hasActiveFilter =
      state.category !== "all" ||
      state.subType !== "all" ||
      state.city !== "all" ||
      state.search !== "" ||
      state.onlyFavorites;

    resetAllFiltersBtn.hidden = !hasActiveFilter;
    resultsInfo.innerHTML = state.onlyFavorites
      ? `Favorilerinizde <strong>${items.length}</strong> ilan gösteriliyor`
      : `Toplam <strong>${items.length}</strong> doğrulanmış ilan listeleniyor`;

    if (items.length === 0) {
      container.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    container.innerHTML = items
      .map((item) => {
        const isLiked = favorites.has(item.id);
        const catLabel = item.category === "vasita" ? "Vasıta" : "Emlak";
        const fallback = FALLBACK_IMAGES[item.category];
        const chipsHtml = item.chips.map((c) => `<span class="spec-chip">${c}</span>`).join("");

        return `
          <article class="listing-card" data-id="${item.id}">
            <div class="card-media" onclick="window.openListingDetail(${item.id})">
              <img
                src="${item.images[0]}"
                alt="${item.title}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${fallback}';"
              />
              <div class="card-badges">
                <span class="cat-badge ${item.category}">${catLabel}</span>
                <span class="sub-badge">${item.subType}</span>
              </div>
              <button
                class="fav-icon-btn ${isLiked ? "liked" : ""}"
                onclick="window.handleFavClick(${item.id}, event)"
                title="${isLiked ? "Favorilerden Çıkar" : "Favorilere Ekle"}"
              >
                <svg class="icon-sm" viewBox="0 0 24 24" fill="${isLiked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
              <span class="photo-count-tag">
                📷 ${item.images.length} Fotoğraf
              </span>
            </div>

            <div class="card-body">
              <div class="card-location">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>${item.location}</span>
              </div>

              <h3 class="card-title" onclick="window.openListingDetail(${item.id})">${item.title}</h3>

              <div class="card-specs">${chipsHtml}</div>

              <div class="card-footer">
                <div class="price-row">
                  <span class="card-price">${formatPrice(item.price)}</span>
                  <span class="card-date">${item.date}</span>
                </div>
                <button class="btn-card-detail" onclick="window.openListingDetail(${item.id})">
                  <span>İlanı İncele</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  window.handleFavClick = toggleFavorite;

  window.openListingDetail = function (id) {
    const item = listings.find((x) => x.id === id);
    if (!item) return;

    const fallback = FALLBACK_IMAGES[item.category];
    const catLabel = item.category === "vasita" ? "Vasıta" : "Emlak";
    const specsRows = Object.entries(item.specs)
      .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
      .join("");

    const thumbsHtml = item.images
      .map(
        (img, idx) => `
        <button class="thumb-btn ${idx === 0 ? "active" : ""}" onclick="window.switchModalPhoto(this, '${img}', '${fallback}')">
          <img src="${img}" alt="Fotoğraf ${idx + 1}" onerror="this.onerror=null;this.src='${fallback}';" />
        </button>
      `
      )
      .join("");

    detailModalContent.innerHTML = `
      <div class="detail-grid">
        <div>
          <div class="gallery-main">
            <img id="modalMainImg" src="${item.images[0]}" alt="${item.title}" onerror="this.onerror=null;this.src='${fallback}';" />
          </div>
          <div class="gallery-thumbs">${thumbsHtml}</div>
        </div>

        <div class="detail-info">
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="cat-badge ${item.category}">${catLabel}</span>
            <span class="sub-badge">${item.subType}</span>
            <span style="font-size:0.8rem;color:var(--text-secondary);margin-left:auto;">${item.location}</span>
          </div>

          <h2>${item.title}</h2>
          <div class="detail-price">${formatPrice(item.price)}</div>

          <table class="detail-specs-table">
            <tbody>${specsRows}</tbody>
          </table>

          <p class="detail-desc">${item.description}</p>

          <div class="seller-box">
            <div>
              <div style="font-weight:700;font-size:0.92rem;">${item.seller.name}</div>
              <div style="font-size:0.78rem;color:#6ee7b7;">${item.seller.verified ? "✓ Doğrulanmış İlan Sahibi" : "Bireysel Satıcı"}</div>
            </div>
            <span id="sellerPhoneDisplay" style="font-weight:700;color:var(--text-secondary);font-size:0.88rem;">05XX XXX XX XX</span>
          </div>

          <div class="detail-actions">
            <button class="btn btn-emerald" onclick="window.revealSellerPhone('${item.seller.phone}')">
              📞 Numarayı Göster
            </button>
            <button class="btn btn-primary-glow" onclick="window.sendQuickMessage('${item.title.replace(/'/g, "")}')">
              💬 Mesaj Gönder
            </button>
          </div>
        </div>
      </div>
    `;

    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
  };

  window.switchModalPhoto = function (btn, src, fallback) {
    const mainImg = document.getElementById("modalMainImg");
    mainImg.src = src;
    mainImg.onerror = () => { mainImg.src = fallback; };
    document.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  };

  window.revealSellerPhone = function (phone) {
    const el = document.getElementById("sellerPhoneDisplay");
    if (el) {
      el.textContent = phone;
      el.style.color = "#6ee7b7";
      showToast(`İlan sahibi numarası görüntülendi: ${phone}`);
    }
  };

  window.sendQuickMessage = function (title) {
    showToast(`"${title}" ilanı için satıcıya hızlı mesaj iletildi!`);
  };

  function closeAllModals() {
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
    newListingModal.classList.remove("open");
    newListingModal.setAttribute("aria-hidden", "true");
  }

  function resetAllFilters() {
    state.category = "all";
    state.subType = "all";
    state.city = "all";
    state.sort = "featured";
    state.search = "";
    state.onlyFavorites = false;

    searchInput.value = "";
    clearSearchBtn.hidden = true;
    subTypeFilter.value = "all";
    cityFilter.value = "all";
    sortSelect.value = "featured";
    favFilterBtn.classList.remove("active-fav");

    document.querySelectorAll(".tab-btn").forEach((t) => {
      t.classList.toggle("active", t.dataset.category === "all");
    });

    renderListings();
  }

  // Event Listeners
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.onlyFavorites = false;
      favFilterBtn.classList.remove("active-fav");
      state.category = btn.dataset.category;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderListings();
    });
  });

  document.querySelectorAll("[data-quick-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      const cat = el.dataset.quickCat;
      state.onlyFavorites = false;
      favFilterBtn.classList.remove("active-fav");
      state.category = cat;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.category === cat);
      });
      renderListings();
      document.getElementById("vitrinSection").scrollIntoView({ behavior: "smooth" });
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    clearSearchBtn.hidden = state.search.length === 0;
    renderListings();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    renderListings();
  });

  subTypeFilter.addEventListener("change", (e) => {
    state.subType = e.target.value;
    renderListings();
  });

  cityFilter.addEventListener("change", (e) => {
    state.city = e.target.value;
    renderListings();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderListings();
  });

  favFilterBtn.addEventListener("click", () => {
    state.onlyFavorites = !state.onlyFavorites;
    favFilterBtn.classList.toggle("active-fav", state.onlyFavorites);
    renderListings();
  });

  gridViewBtn.addEventListener("click", () => {
    state.viewMode = "grid";
    gridViewBtn.classList.add("active");
    listViewBtn.classList.remove("active");
    renderListings();
  });

  listViewBtn.addEventListener("click", () => {
    state.viewMode = "list";
    listViewBtn.classList.add("active");
    gridViewBtn.classList.remove("active");
    renderListings();
  });

  resetAllFiltersBtn.addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);
  document.getElementById("resetLogo").addEventListener("click", (e) => {
    e.preventDefault();
    resetAllFilters();
  });

  closeDetailModal.addEventListener("click", closeAllModals);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeAllModals();
  });

  openNewListingBtn.addEventListener("click", () => {
    newListingModal.classList.add("open");
    newListingModal.setAttribute("aria-hidden", "false");
  });
  closeNewModal.addEventListener("click", closeAllModals);
  cancelNewModal.addEventListener("click", closeAllModals);
  newListingModal.addEventListener("click", (e) => {
    if (e.target === newListingModal) closeAllModals();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  newListingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("fCategory").value;
    const subType = document.getElementById("fSubType").value.trim();
    const title = document.getElementById("fTitle").value.trim();
    const price = Number(document.getElementById("fPrice").value);
    const location = document.getElementById("fLocation").value.trim();
    const spec1 = document.getElementById("fSpec1").value.trim();
    const spec2 = document.getElementById("fSpec2").value.trim();
    const customImg = document.getElementById("fImage").value.trim();
    const desc = document.getElementById("fDesc").value.trim();

    const cityPart = location.includes("/") ? location.split("/")[1].trim() : "İstanbul";
    const imgUrl = customImg || FALLBACK_IMAGES[category];

    const newItem = {
      id: Date.now(),
      category,
      subType,
      title,
      price,
      city: cityPart,
      location,
      date: "Az önce",
      featured: true,
      chips: [spec1, spec2, "Doğrulanmış"],
      specs: {
        "Kategori": category === "vasita" ? "Vasıta" : "Emlak",
        "Alt Tür": subType,
        "Özellik 1": spec1,
        "Özellik 2": spec2,
        "Konum": location
      },
      seller: { name: "Yeni İlan Sahibi", phone: "0532 555 44 33", verified: true },
      description: desc,
      images: [imgUrl, FALLBACK_IMAGES[category], imgUrl]
    };

    listings.unshift(newItem);
    localStorage.setItem("vitrin360_listings", JSON.stringify(listings));
    newListingForm.reset();
    closeAllModals();
    updateCounters();
    renderListings();
    showToast("Yeni ilanınız başarıyla vitrine eklendi!");
  });

  // Başlangıç
  updateCounters();
  renderListings();
})();
