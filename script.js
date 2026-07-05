/* =========================================================
   COCOBELLA — script.js
   Todo lo que normalmente cambiarás está arriba, en CONFIG
   y en el array PRODUCTS. No hace falta tocar el resto.
   ========================================================= */

/* ---------------------------------------------------------
   1. CONFIGURACIÓN — datos de contacto de la tienda
   --------------------------------------------------------- */
const CONFIG = {
  // Número de WhatsApp en formato internacional, SIN "+" ni espacios
  // Ejemplo España: 34 6xx xxx xxx  ->  "346XXXXXXXX"
  whatsappNumber: "34600000000",

  // Usuario de Instagram (sin @)
  instagramUser: "cocobella_brand",

  // Email de contacto
  email: "cocobellabrand@gmail.com",

  // Mensaje genérico que se envía al pulsar el botón de WhatsApp general
  whatsappGenericMessage: "¡Hola! Me gustaría saber más sobre vuestros productos 😊",
};

/* ---------------------------------------------------------
   2. PRODUCTOS — sustituye estos datos por los tuyos reales.
   image: deja "" para usar un icono decorativo automático,
   o pon la ruta a tu foto real, p.ej. "vestido-01.jpg" (colócala en esta misma carpeta)
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    id: "vestido-flores-rosa",
    name: "VESTIDO FLORES ROSA",
    category: "Vestidos",
    color: "Rosa",
    sizes: "S-M-L-XL",
    price: 29.90,
    description: "Vestido midi de flores en tono rosa empolvado, manga corta y cintura ajustable con lazada. Ligero y fresco, perfecto para el día a día o para una tarde de verano.",
    featured: true,
    image: ""
  },
  {
    id: "blusa-lino-beige",
    name: "BLUSA LINO BEIGE",
    category: "Blusas",
    color: "Beige",
    sizes: "S-M-L",
    price: 19.90,
    description: "Blusa de lino en color beige natural, cuello camisero y botones frontales. Fresca, cómoda y muy fácil de combinar con vaqueros o falda.",
    featured: false,
    image: ""
  },
  {
    id: "bolso-mimbre-natural",
    name: "BOLSO MIMBRE NATURAL",
    category: "Bolsos",
    color: "Natural",
    sizes: "Talla única",
    price: 24.90,
    description: "Bolso de mimbre trenzado con asas de piel sintética y detalle de borla. El complemento perfecto para looks de verano, playa o eventos al aire libre.",
    featured: true,
    image: ""
  },
  {
    id: "pañuelo-gingham-rosa",
    name: "PAÑUELO GINGHAM ROSA",
    category: "Accesorios",
    color: "Rosa",
    sizes: "Talla única",
    price: 9.90,
    description: "Pañuelo de cuadros vichy en rosa y blanco, ideal para el pelo, el cuello o el asa del bolso. Un detalle pequeño que marca la diferencia.",
    featured: false,
    image: ""
  },
  {
    id: "conjunto-punto-crema",
    name: "CONJUNTO PUNTO CREMA",
    category: "Conjuntos",
    color: "Crema",
    sizes: "S-M-L",
    price: 34.90,
    description: "Conjunto de punto fino en tono crema, top de tirantes y chaqueta a juego. Elegante y versátil, para el día o para la noche con un blazer.",
    featured: false,
    image: ""
  },
  {
    id: "falda-vaquera-azul",
    name: "FALDA VAQUERA AZUL",
    category: "Faldas",
    color: "Azul",
    sizes: "S-M-L-XL",
    price: 22.90,
    description: "Falda vaquera midi en lavado azul medio, con botonadura frontal y bolsillos laterales. Un básico atemporal que combina con todo.",
    featured: false,
    image: ""
  },
  {
    id: "aretes-perla-dorado",
    name: "ARETES PERLA DORADO",
    category: "Accesorios",
    color: "Dorado",
    sizes: "Talla única",
    price: 7.90,
    description: "Aretes dorados con detalle de perla, ligeros y delicados. Aportan un toque elegante a cualquier look, de día o de noche.",
    featured: true,
    image: ""
  },
  {
    id: "camisa-oversize-blanca",
    name: "CAMISA OVERSIZE BLANCA",
    category: "Blusas",
    color: "Blanco",
    sizes: "S-M-L-XL",
    price: 21.90,
    description: "Camisa oversize blanca de algodón suave, corte relajado y mangas remangables. Un básico que nunca falla, sola o abierta sobre un top.",
    featured: false,
    image: ""
  },
  {
    id: "vestido-lino-verde",
    name: "VESTIDO LINO VERDE",
    category: "Vestidos",
    color: "Verde",
    sizes: "S-M-L",
    price: 27.90,
    description: "Vestido largo de lino en verde salvia, tirantes ajustables y bolsillos laterales. Fresco, cómodo y con mucha caída.",
    featured: false,
    image: ""
  },
  {
    id: "bolso-bandolera-negro",
    name: "BOLSO BANDOLERA NEGRO",
    category: "Bolsos",
    color: "Negro",
    sizes: "Talla única",
    price: 26.90,
    description: "Bolso bandolera negro de piel sintética texturizada, cierre de cremallera y correa ajustable. Compacto pero con espacio de sobra para lo esencial.",
    featured: false,
    image: ""
  },
  {
    id: "cinturon-trenzado-camel",
    name: "CINTURÓN TRENZADO CAMEL",
    category: "Accesorios",
    color: "Camel",
    sizes: "S-M / L-XL",
    price: 11.90,
    description: "Cinturón trenzado en tono camel con hebilla dorada. Ideal para marcar la cintura sobre vestidos, blusas o conjuntos de punto.",
    featured: false,
    image: ""
  },
  {
    id: "conjunto-lino-blanco",
    name: "CONJUNTO LINO BLANCO",
    category: "Conjuntos",
    color: "Blanco",
    sizes: "S-M-L",
    price: 32.90,
    description: "Conjunto de camisa y pantalón ancho en lino blanco. Fresco, elegante y perfecto para los días de más calor sin renunciar al estilo.",
    featured: true,
    image: ""
  },
];

/* ---------------------------------------------------------
   3. Utilidades visuales — colores e iconos de categoría
   (solo se usan si el producto no tiene foto real)
   --------------------------------------------------------- */
const COLOR_GRADIENTS = {
  "Rosa":    ["#F3B8C0", "#E38A96"],
  "Beige":   ["#E9DCC5", "#CBB48D"],
  "Natural": ["#E3D3B8", "#C7A97D"],
  "Crema":   ["#F0E6D2", "#D8C29C"],
  "Azul":    ["#B9D2DC", "#8FB2C0"],
  "Dorado":  ["#EAD3A0", "#C9A365"],
  "Blanco":  ["#F3EFE7", "#D8CFBE"],
  "Verde":   ["#C4D3B8", "#9BB98C"],
  "Negro":   ["#8A7A70", "#5C4132"],
  "Camel":   ["#D9B888", "#B08D5C"],
};

const CATEGORY_ICONS = {
  "Vestidos":   `<path d="M50 8 L38 24 L44 30 L36 92 L64 92 L56 30 L62 24 Z" fill="currentColor"/>`,
  "Blusas":     `<path d="M30 20 L44 10 L56 10 L70 20 L64 34 L58 28 L58 90 L42 90 L42 28 L36 34 Z" fill="currentColor"/>`,
  "Bolsos":     `<path d="M32 40 h36 a4 4 0 0 1 4 4 l4 40 a4 4 0 0 1-4 4 H28 a4 4 0 0 1-4-4 l4-40 a4 4 0 0 1 4-4z" fill="currentColor"/><path d="M38 40 v-6 a12 12 0 0 1 24 0 v6" fill="none" stroke="currentColor" stroke-width="4"/>`,
  "Accesorios": `<path d="M50 12 a10 10 0 1 1 -0.1 0 z M46 22 L36 70 a10 10 0 0 0 28 0 L54 22 Z" fill="currentColor"/>`,
  "Conjuntos":  `<path d="M30 18 L44 10 L56 10 L70 18 L64 30 L58 26 L58 50 L64 90 L52 90 L50 56 L48 90 L36 90 L42 50 L42 26 L36 30 Z" fill="currentColor"/>`,
  "Faldas":     `<path d="M38 12 h24 l6 20 H32 Z" fill="currentColor"/><path d="M32 32 h36 l10 56 H22 Z" fill="currentColor"/>`,
};

function thumbBackground(colorName){
  const g = COLOR_GRADIENTS[colorName] || ["#E9DCC5", "#C9A987"];
  return `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
}

function thumbIcon(category){
  return CATEGORY_ICONS[category] || CATEGORY_ICONS["Accesorios"];
}

/* ---------------------------------------------------------
   4. Enlaces de WhatsApp / Instagram / Email
   --------------------------------------------------------- */
function waLink(message){
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
function productMessage(p){
  return `¡Hola! Me interesa este modelo de Cocobella: "${p.name}" (${p.color}, ${p.price.toFixed(2)} €). ¿Me confirmáis disponibilidad y tallas?`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Botones generales de WhatsApp
  document.getElementById("waHeaderBtn").href = waLink(CONFIG.whatsappGenericMessage);
  document.getElementById("waFloat").href = waLink(CONFIG.whatsappGenericMessage);

  const waContact = document.getElementById("waContactCard");
  waContact.href = waLink(CONFIG.whatsappGenericMessage);
  document.getElementById("waContactText").textContent = `+${CONFIG.whatsappNumber}`;

  const igContact = document.getElementById("igContactCard");
  igContact.href = `https://instagram.com/${CONFIG.instagramUser}`;
  document.getElementById("igContactText").textContent = `@${CONFIG.instagramUser}`;

  const emailContact = document.getElementById("emailContactCard");
  emailContact.href = `mailto:${CONFIG.email}`;
  document.getElementById("emailContactText").textContent = CONFIG.email;

  document.getElementById("year").textContent = new Date().getFullYear();

  initShop();
  initModal();
  initMobileNav();
});

/* ---------------------------------------------------------
   5. Tienda: filtros + render de tarjetas
   --------------------------------------------------------- */
let activeCategory = "Todos";
let activeColor = "Todos";

function getCategories(){ return ["Todos", ...new Set(PRODUCTS.map(p => p.category))]; }
function getColors(){ return ["Todos", ...new Set(PRODUCTS.map(p => p.color))]; }

function initShop(){
  drawCategoryChips();
  drawColorChips();
  renderProducts();
}

function drawCategoryChips(){
  renderChips("categoryFilters", getCategories(), activeCategory, (val) => {
    activeCategory = val;
    drawCategoryChips();
    renderProducts();
  });
}

function drawColorChips(){
  renderChips("colorFilters", getColors(), activeColor, (val) => {
    activeColor = val;
    drawColorChips();
    renderProducts();
  });
}

// Renderiza un grupo de chips de filtro y liga sus eventos
function renderChips(containerId, values, active, onSelect){
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  values.forEach(val => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (val === active ? " active" : "");
    chip.textContent = val;
    chip.addEventListener("click", () => onSelect(val));
    container.appendChild(chip);
  });
}

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  grid.innerHTML = "";

  const filtered = PRODUCTS.filter(p =>
    (activeCategory === "Todos" || p.category === activeCategory) &&
    (activeColor === "Todos" || p.color === activeColor)
  );

  emptyState.hidden = filtered.length > 0;

  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Ver detalles de ${p.name}`);

    const thumbHTML = p.image
      ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">`
      : `<svg viewBox="0 0 100 100">${thumbIcon(p.category)}</svg>`;

    card.innerHTML = `
      <div class="product-thumb" style="background:${p.image ? 'none' : thumbBackground(p.color)}">
        ${p.featured ? '<span class="badge">Destacado</span>' : ''}
        ${thumbHTML}
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <span class="product-color">${p.color} · ${p.sizes}</span>
        <div class="product-footer">
          <span class="product-price">${p.price.toFixed(2)} €</span>
          <span class="product-view">Ver →</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openModal(p));
    card.addEventListener("keypress", (e) => {
      if (e.key === "Enter" || e.key === " ") openModal(p);
    });

    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------
   6. Modal de producto
   --------------------------------------------------------- */
function initModal(){
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function openModal(p){
  const modal = document.getElementById("productModal");

  document.getElementById("modalCat").textContent = p.category;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalColor").textContent = p.color;
  document.getElementById("modalSizes").textContent = p.sizes;
  document.getElementById("modalPrice").textContent = `${p.price.toFixed(2)} €`;

  const badge = document.getElementById("modalBadge");
  badge.hidden = !p.featured;

  const thumb = document.getElementById("modalThumb");
  if (p.image){
    thumb.style.background = "none";
    thumb.innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">`;
  } else {
    thumb.style.background = thumbBackground(p.color);
    thumb.innerHTML = `<svg viewBox="0 0 100 100">${thumbIcon(p.category)}</svg>`;
  }

  document.getElementById("modalWaBtn").href = waLink(productMessage(p));

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(){
  document.getElementById("productModal").hidden = true;
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------
   7. Navegación móvil
   --------------------------------------------------------- */
function initMobileNav(){
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}
