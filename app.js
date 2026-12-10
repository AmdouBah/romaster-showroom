// ROMASTER® 1987 — Cinema Luxury Interactive Showroom
const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const I18N = {
  fr: {
    navMaquette: "Maquette",
    navShowroom: "Showroom",
    navCanvas: "Full Canvas",
    navFloors: "Étages 3D",
    navCatalog: "Catalogue",
    modeDetail: "Détail",
    modeGros: "Gros",
    heroKicker: "LALELİ · ISTANBUL · MAISON FONDÉE EN 1987",
    heroTitle: "UNE LIGNE.<br>UNE MAISON DE LUXE.",
    heroLead: "Du croquis architectural aux salons privés : entrez dans le flagship ROMASTER en défilant, explorez chaque coupe Full Canvas et parcourez les étages gros & détail.",
    heroCtaEnter: "Entrer dans le Showroom",
    heroCtaCatalog: "Explorer les 235 Modèles",
    dock1: "Maquette 3D",
    dock2: "Showroom RDC",
    dock3: "Veste Full Canvas",
    dock4: "Étages 1·2·3",
    act2Eyebrow: "ACTE 02 · IMMERSION BOUTIQUE",
    act2TitleFacade: "L'Entrée sur Mesihpaşa",
    act2DescFacade: "Scrollez pour ouvrir les portes vitrées et entrer au rez-de-chaussée.",
    act2TitleInside: "Le Rez-de-Chaussée ROMASTER",
    act2DescInside: "Boiseries bleu roi, double rangée de costumes 220's, galerie chaussures et mur de cravates.",
    ambLabel: "Ambiance",
    ambDay: "JOUR",
    ambNight: "SOIR",
    pinCroise: "Portants Haut · Croisés",
    pinCostume: "Portants Bas · 2 Boutons",
    pinCravate: "Mur Cravates & Comptoir",
    pinBlazer: "Mannequins · Blazers",
    pinShoes: "Mur Chaussures",
    enterProgWalk: "Visite en cours — scrollez ou touchez un rayon",
    enterProgInside: "Showroom ouvert — explorez les rayons dorés",
    goElevator: "Ascenseur Étages 1–3",
    act3Eyebrow: "ACTE 03 · SAVOIR-FAIRE FULL CANVAS",
    act3Title: "La Veste Croisée Vivante",
    btnExplode: "Ouvrir / Vue Éclatée",
    btnClose: "Refermer la Veste",
    finishLbl: "Nuance Atelier",
    finChoc: "Chocolat",
    finBeige: "Beige",
    finNavy: "Bleu Nuit",
    finNoir: "Noir",
    sizesWord: "Tailles",
    seeCroises: "Voir les Croisés",
    spec1Title: "Laine Super 220's",
    spec2Title: "Croisé 6 Boutons",
    spec3Title: "Entoilage Full Canvas",
    spec4Title: "Doublure Satin Champagne",
    specs: [
      "Tissu italien Super 220's sélectionné pour un tombé impeccable sans plis, disponible du 44 au 54.",
      "Coupe croisée 6 boutons structurée à large revers en pointe — signature de la maison depuis 1987.",
      "Entoilage complet en crin naturel cousu main : la veste épouse naturellement le buste au fil des ports.",
      "Doublure intérieure satin champagne respirante avec poches passepoilées et finitions main."
    ],
    act4Eyebrow: "ACTE 04 · PLAN ARCHITECTURAL 3D",
    act4Title: "L'Expérience par Étage",
    act4Sub: "Sélectionnez un étage dans l'ascenseur et touchez les portants gauche ou droite sur la coupe 3D pour ouvrir la collection.",
    flRdc: "Détail & Accueil",
    fl1: "Gros & Croisés",
    fl2: "Blazers & Pantalons",
    fl3: "Export & Lots",
    act5Eyebrow: "ACTE 05 · ARCHIVE COMPLÈTE BOUTIQUE",
    act5Title: "Catalogue ROMASTER",
    searchPh: "Rechercher un modèle, #ID, coupe, couleur…",
    loadMore: "Afficher plus de modèles",
    allCats: "Tout voir",
    allColors: "Toutes couleurs",
    modelsWord: "modèles",
    openBay: "Ouvrir →",
    detailWord: "Détail",
    wholesaleWord: "Gros",
    colorsWord: "Couleurs",
    cutWord: "Coupe",
    refWord: "Réf Telegram",
    waOrder: "Commander / Demander sur WhatsApp"
  },
  tr: {
    navMaquette: "Maket",
    navShowroom: "Showroom",
    navCanvas: "Full Canvas",
    navFloors: "3D Katlar",
    navCatalog: "Katalog",
    modeDetail: "Perakende",
    modeGros: "Toptan",
    heroKicker: "LALELİ · İSTANBUL · 1987'DEN BERİ",
    heroTitle: "TEK ÇİZGİ.<br>BİR LÜKS MODA EVİ.",
    heroLead: "Mimari maketten özel VIP salonlara: kaydırarak ROMASTER mağazasına girin, Full Canvas ceket yapısını inceleyin ve tüm katları keşfedin.",
    heroCtaEnter: "Showroom'a Gir",
    heroCtaCatalog: "235 Modeli İncele",
    dock1: "3D Maket",
    dock2: "Zemin Showroom",
    dock3: "Full Canvas Ceket",
    dock4: "1·2·3. Katlar",
    act2Eyebrow: "BÖLÜM 02 · MAĞAZA TURU",
    act2TitleFacade: "Mesihpaşa Ana Giriş",
    act2DescFacade: "Cam kapıları açmak ve zemin kata girmek için aşağı kaydırın.",
    act2TitleInside: "ROMASTER Zemin Kat",
    act2DescInside: "Lacivert duvar panelleri, çift katlı 220's takım askıları, ayakkabı ve kravat galerisi.",
    ambLabel: "Atmosfer",
    ambDay: "GÜNDÜZ",
    ambNight: "GECE VIP",
    pinCroise: "Üst Askı · Kruvaze",
    pinCostume: "Alt Askı · 2 Düğme",
    pinCravate: "Kravat Duvarı & Kasa",
    pinBlazer: "Mankenler · Blazer",
    pinShoes: "Ayakkabı Duvarı",
    enterProgWalk: "Mağaza turu — kaydırın veya reyona dokunun",
    enterProgInside: "Showroom açık — altın noktalara dokunun",
    goElevator: "Asansör 1–3. Kat",
    act3Eyebrow: "BÖLÜM 03 · FULL CANVAS İŞÇİLİK",
    act3Title: "Canlı Kruvaze Ceket",
    btnExplode: "Aç / İç Katmanlar",
    btnClose: "Ceketi Kapat",
    finishLbl: "Atölye Rengi",
    finChoc: "Çikolata",
    finBeige: "Bej",
    finNavy: "Lacivert",
    finNoir: "Siyah",
    sizesWord: "Bedenler",
    seeCroises: "Kruvazeleri Gör",
    spec1Title: "Super 220's Yün",
    spec2Title: "6 Düğme Kruvaze",
    spec3Title: "Full Canvas Tela",
    spec4Title: "Şampanya Saten Astar",
    specs: [
      "Kırışmayan kusursuz döküm için seçilmiş Super 220's kumaş, 44'ten 54 bedene kadar.",
      "1987'den beri imza kesimimiz olan geniş sivri yaka 6 düğmeli kruvaze siluet.",
      "El dikişi doğal at kılı Full Canvas tela: giydikçe vücudunuzun formunu doğal alır.",
      "Nefes alan şampanya saten iç astar, iç cep işçiliği ve özel terzi detayları."
    ],
    act4Eyebrow: "BÖLÜM 04 · 3D İZOMETRİK KAT PLANI",
    act4Title: "Katlara Göre Showroom",
    act4Sub: "Asansörden kat seçin ve 3D plan üzerindeki sol veya sağ reyonlara dokunarak koleksiyonu açın.",
    flRdc: "Zemin · Perakende",
    fl1: "Toptan & Kruvaze",
    fl2: "Blazer & Pantolon",
    fl3: "İhracat & Seriler",
    act5Eyebrow: "BÖLÜM 05 · TÜM MAĞAZA ARŞİVİ",
    act5Title: "ROMASTER Kataloğu",
    searchPh: "Model, #ID, kesim veya renk ara…",
    loadMore: "Daha fazla model göster",
    allCats: "Tümü",
    allColors: "Tüm renkler",
    modelsWord: "model",
    openBay: "Aç →",
    detailWord: "Perakende",
    wholesaleWord: "Toptan",
    colorsWord: "Renkler",
    cutWord: "Kesim",
    refWord: "Telegram Ref",
    waOrder: "WhatsApp'tan Sipariş / Bilgi Al"
  }
};

const ISO_FLOORS = {
  RDC: [
    { sideFr: "GAUCHE HAUT", sideTr: "SOL ÜST", fr: "Costumes Croisés 220's", tr: "Kruvaze Takımlar 220's", sizes: "44 – 54", zcat: "croise" },
    { sideFr: "GAUCHE BAS", sideTr: "SOL ALT", fr: "Costumes 2 Boutons", tr: "2 Düğme Takımlar", sizes: "46 – 58", zcat: "costume" },
    { sideFr: "DROITE VITRINE", sideTr: "SAĞ VİTRİN", fr: "Blazers & Mannequins", tr: "Blazer & Mankenler", sizes: "46 – 58", zcat: "blazer" },
    { sideFr: "DROITE & FOND", sideTr: "SAĞ & ARKA", fr: "Chaussures & Cravates", tr: "Ayakkabı & Kravat", sizes: "40 – 45 / Lots", zcat: "chaussures" }
  ],
  "1": [
    { sideFr: "PORTANTS GAUCHE 1", sideTr: "SOL REYON 1", fr: "Séries Gros Croisés 220's", tr: "Toptan Kruvaze Seriler", sizes: "Série 44–54", zcat: "croise" },
    { sideFr: "PORTANTS GAUCHE 2", sideTr: "SOL REYON 2", fr: "Costumes Poche Plaquée", tr: "Torba Cep Takımlar", sizes: "44 – 58", zcat: "poche_plaquee" },
    { sideFr: "PORTANTS DROITE 1", sideTr: "SAĞ REYON 1", fr: "Séries Couleurs 2 Boutons", tr: "Renk Serisi 2 Düğme", sizes: "Série 5–6 pcs", zcat: "costume" },
    { sideFr: "TABLE VIP GROS", sideTr: "VIP TOPTAN MASA", fr: "Blazers Slim Fit Gros", tr: "Toptan Slim Fit Blazer", sizes: "46 – 58", zcat: "blazer" }
  ],
  "2": [
    { sideFr: "PORTANTS GAUCHE 1", sideTr: "SOL REYON 1", fr: "Blazers Couleurs Été/Hiver", tr: "Renkli Blazer Ceketler", sizes: "46 – 58", zcat: "blazer" },
    { sideFr: "PORTANTS GAUCHE 2", sideTr: "SOL REYON 2", fr: "Vestes Croisées Habillées", tr: "Kruvaze Ceketler", sizes: "44 – 54", zcat: "croise" },
    { sideFr: "PORTANTS DROITE 1", sideTr: "SAĞ REYON 1", fr: "Pantalons Laine & Coupes", tr: "Yün Pantolon Koleksiyonu", sizes: "42 – 54", zcat: "pantalon" },
    { sideFr: "PORTANTS DROITE 2", sideTr: "SAĞ REYON 2", fr: "Costumes Big Size", tr: "Büyük Beden Takımlar", sizes: "56 – 64", zcat: "costume" }
  ],
  "3": [
    { sideFr: "ZONE EXPORT A", sideTr: "İHRACAT BÖLGE A", fr: "Lots Export Afrique / Dubaï", tr: "Afrika / Dubai İhracat", sizes: "Séries complètes", zcat: "costume" },
    { sideFr: "ZONE EXPORT B", sideTr: "İHRACAT BÖLGE B", fr: "Séries Croisés Luxe 220's", tr: "Lüks Kruvaze Seriler", sizes: "44 – 54", zcat: "croise" },
    { sideFr: "GALERIE DROITE", sideTr: "SAĞ GALERİ", fr: "Chaussures Cuir Gros", tr: "Toptan Deri Ayakkabı", sizes: "Série 40–45", zcat: "chaussures" },
    { sideFr: "BOUTIQUE LOTS", sideTr: "TOPTAN AKSESUAR", fr: "Cravates & Coffrets (Min 30)", tr: "Kravat Serisi (Min 30)", sizes: "Min. 30 pcs", zcat: "cravate" }
  ]
};

let CATALOG = [];
let MANIFEST = null;
let enterFrames = [];
let suitFrames = [];

let lang = "fr";
let priceMode = "detail"; // 'detail' | 'gros'
let ambiance = "day";     // 'day' | 'night'
let isoFloor = "RDC";

let enterTarget = 0, enterSmooth = 0;
let suitTarget = 0, suitSmooth = 0;
let manualSuitOverride = false;
let manualSuitTimer = null;
let selectedSuitSpec = 0;
let selectedFinish = "chocolate";
let selectedSize = "46";

let activeCatFilter = "ALL";
let activeColorFilter = "ALL";
let searchQuery = "";
let visibleLimit = 24;

let drawerItems = [];
let drawerColor = "ALL";
let drawerTitleFr = "";
let drawerTitleTr = "";

// =====================================================
// CANVAS COVER DRAW HELPER
// =====================================================
function drawCover(canvas, img) {
  if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
  const ctx = canvas.getContext("2d");
  const cw = canvas.width, ch = canvas.height;
  const iw = img.naturalWidth, ih = img.naturalHeight;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale, dh = ih * scale;
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
}

function preloadSequence(seqInfo, outArr, onFirst) {
  if (!seqInfo || !seqInfo.count) return;
  for (let i = 0; i < seqInfo.count; i++) {
    const im = new Image();
    im.onload = () => { if (i === 0 && onFirst) onFirst(im); };
    im.src = `${seqInfo.prefix}${String(i).padStart(3, "0")}.webp`;
    outArr[i] = im;
  }
}

// =====================================================
// SCROLL PROGRESS ENGINE (ACT 2 & ACT 3)
// =====================================================
function getSectionProgress(el) {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
  return Math.max(0, Math.min(1, -rect.top / scrollable));
}

function updateScrollTargets() {
  const sEnter = document.getElementById("act-showroom");
  enterTarget = getSectionProgress(sEnter);

  if (!manualSuitOverride) {
    const sSuit = document.getElementById("act-jacket");
    suitTarget = getSectionProgress(sSuit);
  }
}

function tick() {
  const fLerp = REDUCED_MOTION ? 1.0 : 0.16;
  enterSmooth += (enterTarget - enterSmooth) * fLerp;
  suitSmooth += (suitTarget - suitSmooth) * fLerp;

  // Render Act 2 Veo Sequence
  const cEnter = document.getElementById("canvas-enter");
  if (enterFrames.length > 0) {
    const seqP = Math.min(1, enterSmooth / 0.85);
    const idx = Math.min(enterFrames.length - 1, Math.max(0, Math.round(seqP * (enterFrames.length - 1))));
    drawCover(cEnter, enterFrames[idx]);
  }
  updateAct2UI(enterSmooth);

  // Render Act 3 Veo Full Canvas Suit Sequence
  const cSuit = document.getElementById("canvas-suit");
  if (suitFrames.length > 0) {
    const idx = Math.min(suitFrames.length - 1, Math.max(0, Math.round(suitSmooth * (suitFrames.length - 1))));
    drawCover(cSuit, suitFrames[idx]);
  }
  updateAct3UI(suitSmooth);

  requestAnimationFrame(tick);
}

function updateAct2UI(p) {
  const t = I18N[lang];
  const inside = p >= 0.62;
  document.getElementById("ambiance-wrap").classList.toggle("visible", inside);
  document.getElementById("showroom-pins").classList.toggle("visible", p >= 0.72);

  document.getElementById("act2-title").textContent = inside ? t.act2TitleInside : t.act2TitleFacade;
  document.getElementById("act2-desc").textContent = inside ? t.act2DescInside : t.act2DescFacade;
  document.getElementById("enter-prog-label").textContent = inside ? t.enterProgInside : t.enterProgWalk;
  document.getElementById("enter-prog-fill").style.width = (p * 100).toFixed(1) + "%";

  const dayLayer = document.getElementById("rdc-day-img");
  const nightLayer = document.getElementById("rdc-night-img");
  if (inside && ambiance === "night") {
    dayLayer.classList.add("hidden");
    nightLayer.classList.remove("hidden");
  } else if (p >= 0.88 && ambiance === "day") {
    nightLayer.classList.add("hidden");
    dayLayer.classList.remove("hidden");
  } else {
    dayLayer.classList.add("hidden");
    nightLayer.classList.add("hidden");
  }
}

function updateAct3UI(p) {
  const t = I18N[lang];
  const exploded = p >= 0.55;
  document.getElementById("suit-callouts").classList.toggle("visible", exploded);
  document.getElementById("toggle-explode-txt").textContent = exploded ? t.btnClose : t.btnExplode;
  const scrubber = document.getElementById("suit-scrubber");
  if (document.activeElement !== scrubber) {
    scrubber.value = Math.round(p * 100);
  }
}

function setAmbiance(mode) {
  ambiance = mode;
  document.getElementById("amb-day-btn").classList.toggle("active", mode === "day");
  document.getElementById("amb-night-btn").classList.toggle("active", mode === "night");
  updateAct2UI(enterSmooth);
}

// =====================================================
// ACT 3 INTERACTIONS (JACKET EXPLODE / COLOR / SIZE)
// =====================================================
function setManualSuit(val01) {
  manualSuitOverride = true;
  suitTarget = Math.max(0, Math.min(1, val01));
  clearTimeout(manualSuitTimer);
  manualSuitTimer = setTimeout(() => { manualSuitOverride = false; }, 5000);
}

function toggleJacketExplode() {
  setManualSuit(suitSmooth >= 0.5 ? 0 : 1);
}

function onSuitScrub(val) {
  setManualSuit(Number(val) / 100);
}

function selectSuitSpec(idx) {
  selectedSuitSpec = idx;
  document.querySelectorAll(".spec-pin").forEach((el, i) => el.classList.toggle("active", i === idx));
  document.getElementById("jacket-spec-detail").textContent = I18N[lang].specs[idx];
}

function setSuitFinish(finish) {
  selectedFinish = finish;
  const wrap = document.getElementById("jacket-canvas-wrap");
  wrap.className = "jacket-canvas-wrap" + (finish === "chocolate" ? "" : ` finish-${finish}`);
  document.querySelectorAll(".swatch-btn").forEach(b => b.classList.toggle("active", b.dataset.finish === finish));
  updateSuitWaLink();
}

function selectSuitSize(btn, sz) {
  selectedSize = sz;
  document.querySelectorAll(".size-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  updateSuitWaLink();
}

function updateSuitWaLink() {
  const msg = encodeURIComponent(`Bonjour ROMASTER, je souhaite des informations sur le Costume Croisé 220's (${selectedFinish}, taille ${selectedSize}).`);
  document.getElementById("suit-wa-link").href = `https://wa.me/905375195244?text=${msg}`;
}

// =====================================================
// CATALOG HELPERS & RENDERING
// =====================================================
function getZoneItems(zcat) {
  if (zcat === "ALL") return CATALOG;
  if (zcat === "poche_plaquee") {
    const pp = CATALOG.filter(p => p.cut === "poche_plaquee" || (p.s || "").toLowerCase().includes("plaqu"));
    return pp.length ? pp : CATALOG.filter(p => p.zcat === "costume");
  }
  return CATALOG.filter(p => p.zcat === zcat);
}

function priceLabel(p) {
  return priceMode === "gros" ? (p.gn || "Gros disponible") : (p.dp || "Sur demande");
}

function renderCardHTML(p) {
  const imgSrc = p.img || "";
  return `
    <button type="button" class="p-card" onclick="openProductModal(${p.id})">
      <div class="p-img-box">
        ${imgSrc ? `<img src="${imgSrc}" alt="${p.t}" loading="lazy">` : ""}
        <span class="p-badge-price">${priceLabel(p)}</span>
        <span class="p-badge-id">#${p.id}</span>
      </div>
      <div class="p-card-body">
        <div class="p-card-title">${p.t}</div>
        <div class="p-card-sub">${p.sz || ""}<br>${priceMode === "gros" ? p.dp : p.gn}</div>
      </div>
    </button>
  `;
}

function updatePinCounts() {
  document.querySelectorAll("[data-count-zone]").forEach(el => {
    const z = el.getAttribute("data-count-zone");
    el.textContent = `${getZoneItems(z).length} ${I18N[lang].modelsWord}`;
  });
}

// Act 4 Isometric Floor Render
function selectIsoFloor(fl) {
  isoFloor = fl;
  document.querySelectorAll(".floor-tab").forEach(tab => {
    const active = tab.dataset.floor === fl;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderIsoBays();
}

function renderIsoBays() {
  const t = I18N[lang];
  const bays = ISO_FLOORS[isoFloor] || ISO_FLOORS.RDC;
  document.getElementById("iso-bays").innerHTML = bays.map(b => {
    const cnt = getZoneItems(b.zcat).length;
    const title = lang === "fr" ? b.fr : b.tr;
    const side = lang === "fr" ? b.sideFr : b.sideTr;
    return `
      <button type="button" class="iso-bay-card" onclick="openZoneDrawer('${b.zcat}', '${b.fr.replace(/'/g, "\\'")}', '${b.tr.replace(/'/g, "\\'")}')">
        <div>
          <span class="bay-side">${side}</span>
          <div class="bay-title">${title}</div>
          <div class="bay-sizes">${t.sizesWord}: ${b.sizes}</div>
        </div>
        <div class="bay-foot">
          <span>${cnt} ${t.modelsWord}</span>
          <span>${t.openBay}</span>
        </div>
      </button>
    `;
  }).join("");
}

// =====================================================
// ACT 5 FULL CATALOG FILTERS & GRID
// =====================================================
function renderCatalogFilters() {
  const t = I18N[lang];
  const cats = [
    { key: "ALL", fr: "Tout voir", tr: "Tümü" },
    { key: "croise", fr: "Croisés", tr: "Kruvaze" },
    { key: "costume", fr: "Costumes", tr: "Takım Elbise" },
    { key: "blazer", fr: "Blazers", tr: "Blazer" },
    { key: "chaussures", fr: "Chaussures", tr: "Ayakkabı" },
    { key: "pantalon", fr: "Pantalons", tr: "Pantolon" },
    { key: "cravate", fr: "Cravates", tr: "Kravat" }
  ];
  document.getElementById("cat-filter-strip").innerHTML = cats.map(c => `
    <button type="button" class="filter-chip ${activeCatFilter === c.key ? "active" : ""}" onclick="setCatFilter('${c.key}')">
      ${lang === "fr" ? c.fr : c.tr} (${getZoneItems(c.key).length})
    </button>
  `).join("");

  const colorSet = new Set();
  CATALOG.forEach(p => (p.co || []).forEach(col => colorSet.add(col)));
  document.getElementById("color-filter-strip").innerHTML =
    `<button type="button" class="filter-chip ${activeColorFilter === "ALL" ? "active" : ""}" onclick="setColorFilter('ALL')">${t.allColors}</button>` +
    Array.from(colorSet).slice(0, 14).map(col => `
      <button type="button" class="filter-chip ${activeColorFilter === col ? "active" : ""}" onclick="setColorFilter('${col.replace(/'/g, "\\'")}')">${col}</button>
    `).join("");
}

function getFilteredCatalog() {
  let list = getZoneItems(activeCatFilter);
  if (activeColorFilter !== "ALL") {
    list = list.filter(p => (p.co || []).includes(activeColorFilter));
  }
  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      String(p.id).includes(q) ||
      (p.t || "").toLowerCase().includes(q) ||
      (p.s || "").toLowerCase().includes(q) ||
      (p.c || "").toLowerCase().includes(q) ||
      (p.co || []).join(" ").toLowerCase().includes(q)
    );
  }
  return list;
}

function renderCatalogGrid() {
  const list = getFilteredCatalog();
  const slice = list.slice(0, visibleLimit);
  document.getElementById("catalog-count-sub").textContent = `${list.length} ${I18N[lang].modelsWord} · ${I18N[lang].modeDetail} & ${I18N[lang].modeGros}`;
  document.getElementById("catalog-grid").innerHTML = slice.map(renderCardHTML).join("");
  document.getElementById("load-more-wrap").classList.toggle("hidden", slice.length >= list.length);
}

function setCatFilter(k) { activeCatFilter = k; visibleLimit = 24; renderCatalogFilters(); renderCatalogGrid(); }
function setColorFilter(c) { activeColorFilter = c; visibleLimit = 24; renderCatalogFilters(); renderCatalogGrid(); }
function onSearchInput(val) { searchQuery = val; visibleLimit = 24; renderCatalogGrid(); }
function loadMoreCatalog() { visibleLimit += 24; renderCatalogGrid(); }

// =====================================================
// INSTANT DRAWER & LIGHTBOX MODAL
// =====================================================
function openZoneDrawer(zcat, titleFr, titleTr) {
  drawerTitleFr = titleFr;
  drawerTitleTr = titleTr;
  drawerItems = getZoneItems(zcat);
  drawerColor = "ALL";
  renderDrawer();
  document.getElementById("drawer-backdrop").classList.add("open");
}

function closeDrawer() {
  document.getElementById("drawer-backdrop").classList.remove("open");
}

function renderDrawer() {
  const t = I18N[lang];
  const list = drawerColor === "ALL" ? drawerItems : drawerItems.filter(p => (p.co || []).includes(drawerColor));
  document.getElementById("drawer-title").textContent = lang === "fr" ? drawerTitleFr : drawerTitleTr;
  document.getElementById("drawer-sub").textContent = `${list.length} ${t.modelsWord}`;

  const colorSet = new Set();
  drawerItems.forEach(p => (p.co || []).forEach(c => colorSet.add(c)));
  document.getElementById("drawer-color-chips").innerHTML =
    `<button type="button" class="filter-chip ${drawerColor === "ALL" ? "active" : ""}" onclick="filterDrawerColor('ALL')">${t.allColors}</button>` +
    Array.from(colorSet).map(c =>
      `<button type="button" class="filter-chip ${drawerColor === c ? "active" : ""}" onclick="filterDrawerColor('${c.replace(/'/g, "\\'")}')">${c}</button>`
    ).join("");

  document.getElementById("drawer-grid").innerHTML = list.slice(0, 40).map(p => `
    <button type="button" class="p-card" onclick="openProductModal(${p.id})">
      <div class="p-img-box">
        ${p.img ? `<img src="${p.img}" alt="${p.t}">` : ""}
        <span class="p-badge-price">${priceLabel(p)}</span>
        <span class="p-badge-id">#${p.id}</span>
      </div>
      <div class="p-card-body">
        <div class="p-card-title">${p.t}</div>
        <div class="p-card-sub">${p.sz || ""}<br>${p.gn}</div>
      </div>
    </button>
  `).join("");
}

function filterDrawerColor(c) { drawerColor = c; renderDrawer(); }

function openProductModal(id) {
  const p = CATALOG.find(x => x.id === id);
  if (!p) return;
  const t = I18N[lang];
  const mainImg = document.getElementById("modal-main-img");
  mainImg.src = p.img || "";
  mainImg.alt = p.t;

  const thumbs = [p.img, p.img2].filter(Boolean);
  document.getElementById("modal-thumbs").innerHTML = thumbs.length > 1
    ? thumbs.map((src, i) => `<button type="button" class="m-thumb ${i === 0 ? "active" : ""}" onclick="switchModalImg('${src}', this)"><img src="${src}" alt=""></button>`).join("")
    : "";

  const waMsg = encodeURIComponent(`Bonjour ROMASTER, je souhaite des informations sur le modèle #${p.id} (${p.t} - ${p.dp}).`);
  document.getElementById("modal-body").innerHTML = `
    <h3 id="modal-title-el">${p.t}</h3>
    <div class="modal-row"><span>${t.detailWord}:</span> <strong>${p.dp}</strong> · <span>${t.wholesaleWord}:</span> <strong>${p.gn}</strong></div>
    <div class="modal-row"><span>${t.sizesWord}:</span> ${p.sz || "-"}</div>
    <div class="modal-row"><span>${t.colorsWord}:</span> ${(p.co || []).join(", ") || "-"}</div>
    <div class="modal-row"><span>${t.cutWord}:</span> ${p.s || p.c}</div>
    <div class="modal-row"><span>${t.refWord}:</span> #${p.id}</div>
    <div class="modal-wa-wrap">
      <a href="https://wa.me/905375195244?text=${waMsg}" target="_blank" rel="noopener" class="btn-gold" style="width:100%">${t.waOrder}</a>
    </div>
  `;
  document.getElementById("product-modal").classList.add("open");
}

function switchModalImg(src, btn) {
  document.getElementById("modal-main-img").src = src;
  document.querySelectorAll(".m-thumb").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function closeProductModal() { document.getElementById("product-modal").classList.remove("open"); }

// =====================================================
// LANGUAGE & PRICING TOGGLES
// =====================================================
function setLang(newLang) {
  lang = newLang;
  document.documentElement.lang = lang;
  document.getElementById("lang-fr-btn").classList.toggle("active", lang === "fr");
  document.getElementById("lang-tr-btn").classList.toggle("active", lang === "tr");

  const t = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (t[k] !== undefined) el.innerHTML = t[k];
  });
  document.getElementById("cat-search").placeholder = t.searchPh;
  selectSuitSpec(selectedSuitSpec);
  updatePinCounts();
  renderIsoBays();
  renderCatalogFilters();
  renderCatalogGrid();
  if (document.getElementById("drawer-backdrop").classList.contains("open")) renderDrawer();
}

function setPriceMode(mode) {
  priceMode = mode;
  document.getElementById("price-detail-btn").classList.toggle("active", mode === "detail");
  document.getElementById("price-gros-btn").classList.toggle("active", mode === "gros");
  renderCatalogGrid();
  if (document.getElementById("drawer-backdrop").classList.contains("open")) renderDrawer();
}

// =====================================================
// INIT
// =====================================================
async function init() {
  try {
    const [manRes, catRes] = await Promise.all([
      fetch("data/cinema_manifest.json"),
      fetch("data/catalog.json")
    ]);
    MANIFEST = await manRes.json();
    CATALOG = await catRes.json();
  } catch (err) {
    console.error("Failed to load ROMASTER data:", err);
  }

  if (MANIFEST && MANIFEST.sequences) {
    preloadSequence(MANIFEST.sequences.seq_enter, enterFrames, (im) => drawCover(document.getElementById("canvas-enter"), im));
    preloadSequence(MANIFEST.sequences.seq_suit, suitFrames, (im) => drawCover(document.getElementById("canvas-suit"), im));
  }

  updatePinCounts();
  renderIsoBays();
  renderCatalogFilters();
  renderCatalogGrid();
  updateScrollTargets();
  tick();
}

window.addEventListener("scroll", updateScrollTargets, { passive: true });
window.addEventListener("resize", updateScrollTargets);

// Subtle hero maquette parallax on desktop
window.addEventListener("mousemove", (e) => {
  if (REDUCED_MOTION || window.innerWidth < 768) return;
  const img = document.getElementById("hero-maquette-img");
  if (!img) return;
  const x = ((e.clientX / window.innerWidth) - 0.5) * -14;
  const y = ((e.clientY / window.innerHeight) - 0.5) * -10;
  img.style.transform = `scale(1.05) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
});

// Expose verification state
window.__ROMASTER_WEB__ = {
  getState: () => ({
    catalogCount: CATALOG.length,
    enterFrames: enterFrames.length,
    suitFrames: suitFrames.length,
    lang,
    priceMode,
    ambiance,
    isoFloor,
    suitSmooth
  })
};

init();
