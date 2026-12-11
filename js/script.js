// ========== API CONFIG ==========
const API_URL = window.location.origin + '/api';

async function apiGet(endpoint) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('API GET error:', err);
    return null;
  }
}

async function apiPost(endpoint, data, extraHeaders) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(extraHeaders || {}) },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || `Error HTTP ${res.status}` };
    return json;
  } catch (err) {
    console.error('API POST error:', err);
    return { error: 'Error de conexión con el servidor' };
  }
}

async function apiPut(endpoint, data) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('API PUT error:', err);
    return null;
  }
}

async function apiDelete(endpoint) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('API DELETE error:', err);
    return null;
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ========== PRODUCT DATA (fallback local) ==========
const products = [
  {
    id: 1,
    name: "Blusa para dama color gris",
    price: 1799.99,
    originalPrice: 2499.99,
    discount: 28,
    rating: 4.8,
    reviews: 124,
    category: "Blusas",
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Tejido ligero y transpirable para máxima comodidad",
      "Diseño elegante ideal para el día a día",
      "Fácil combinación con cualquier prenda"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gris", "Negro", "Blanco"],
    description: "Blusa elegante para dama en color gris. Confeccionada en tela ligera y transpirable, perfecta para el día a día o eventos casuales.",
    specs: {
      "Composición": "100% Poliéster",
      "Talla": "S, M, L, XL",
      "Peso": "0.2 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar a mano"
    }
  },
  {
    id: 2,
    name: "Vestido floral de verano",
    price: 2199.99,
    originalPrice: 3199.99,
    discount: 31,
    rating: 4.9,
    reviews: 89,
    category: "Vestidos",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Estampa floral colorida y vibrante",
      "Tela fresca ideal para verano",
      "Corte favorecedor para toda figura"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Floral Rosa", "Floral Azul"],
    description: "Vestido floral ideal para los días de verano. Estampa colorida y tela fresca que te acompañará en cualquier ocasión.",
    specs: {
      "Composición": "95% Algodón, 5% Elastano",
      "Talla": "S, M, L",
      "Peso": "0.3 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar a máquina"
    }
  },
  {
    id: 3,
    name: "Jeans slim fit azul oscuro",
    price: 1599.99,
    originalPrice: null,
    discount: 0,
    rating: 4.6,
    reviews: 203,
    category: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Corte slim fit moderno y ajustado",
      "Denim de alta calidad y durabilidad",
      "Perfecto para combinar con cualquier look"
    ],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Azul Oscuro", "Azul Medio"],
    description: "Jeans slim fit en color azul oscuro. Corte moderno y ajustado que se adapta a tu cuerpo.",
    specs: {
      "Composición": "98% Algodón, 2% Elastano",
      "Talla": "28, 30, 32, 34, 36",
      "Peso": "0.7 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar del revés"
    }
  },
  {
    id: 4,
    name: "Chaqueta cuero sintético negra",
    price: 3499.99,
    originalPrice: 4999.99,
    discount: 30,
    rating: 4.7,
    reviews: 67,
    category: "Chaquetas",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Diseño clásico atemporal",
      "Forro interior cómodo y abrigado",
      "Cierre metálico de alta calidad"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    description: "Chaqueta de cuero sintético en color negro. Diseño clásico y atemporal que nunca pasa de moda.",
    specs: {
      "Composición": "100% Poliuretano",
      "Talla": "S, M, L, XL",
      "Peso": "0.9 kg",
      "Origen": "Importado",
      "Cuidado": "Limpiar en seco"
    }
  },
  {
    id: 5,
    name: "Falda midi plisada rosa",
    price: 1299.99,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    reviews: 156,
    category: "Faldas",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Plisado elegante y femenino",
      "Corte midi favorecedor",
      "Tela fluida con movimiento"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Rosa", "Beige"],
    description: "Falda midi plisada en color rosa. Corte elegante y femenino, perfecta para combinar con blusas o tops.",
    specs: {
      "Composición": "100% Poliéster",
      "Talla": "S, M, L",
      "Peso": "0.3 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar a mano"
    }
  },
  {
    id: 6,
    name: "Camiseta algodón blanca",
    price: 799.99,
    originalPrice: 1199.99,
    discount: 33,
    rating: 4.4,
    reviews: 312,
    category: "Camisetas",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Algodón 100% natural y suave",
      "Prenda esencial versátil",
      "Cómoda para todo el día"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blanco", "Negro", "Gris"],
    description: "Camiseta básica de algodón en color blanco. Tejido suave y cómodo, prenda esencial en cualquier guardarropa.",
    specs: {
      "Composición": "100% Algodón",
      "Talla": "S, M, L, XL, XXL",
      "Peso": "0.2 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar a máquina"
    }
  },
  {
    id: 7,
    name: "Top asimétrico negro",
    price: 1099.99,
    originalPrice: null,
    discount: 0,
    rating: 4.7,
    reviews: 78,
    category: "Blusas",
    image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Diseño asimétrico moderno y único",
      "Tela elástica y cómoda",
      "Perfecto para noches de salida"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Negro", "Rojo"],
    description: "Top asimétrico en color negro. Diseño moderno y llamativo, ideal para noches de salida.",
    specs: {
      "Composición": "95% Poliéster, 5% Elastano",
      "Talla": "S, M, L",
      "Peso": "0.15 kg",
      "Origen": "Importado",
      "Cuidado": "Lavar a mano"
    }
  },
  {
    id: 8,
    name: "Pantalón palazzo beige",
    price: 1899.99,
    originalPrice: 2699.99,
    discount: 30,
    rating: 4.6,
    reviews: 94,
    category: "Jeans",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Corte amplio y fluido",
      "Comodidad y elegancia en una prenda",
      "Tela ligera perfecta para verano"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "Negro"],
    description: "Pantalón palazzo en color beige. Corte amplio y fluido que brinda comodidad y elegancia.",
    specs: {
      "Composición": "100% Viscosa",
      "Talla": "S, M, L, XL",
      "Peso": "0.4 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Lavar a mano"
    }
  },
  {
    id: 9,
    name: "Blazer oversize gris marengo",
    price: 2999.99,
    originalPrice: null,
    discount: 0,
    rating: 4.8,
    reviews: 45,
    category: "Chaquetas",
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Corte oversize moderno y relajado",
      "Versátil para looks informales o formales",
      "Tela de alta calidad y caída perfecta"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Gris Marengo", "Negro"],
    description: "Blazer oversize en gris marengo. Corte amplio y moderno, perfecto para looks informales o de oficina.",
    specs: {
      "Composición": "65% Poliéster, 35% Viscosa",
      "Talla": "S, M, L",
      "Peso": "0.6 kg",
      "Origen": "Estados Unidos",
      "Cuidado": "Limpiar en seco"
    }
  },
  {
    id: 10,
    name: "Bolso crossbody marrón",
    price: 1699.99,
    originalPrice: 2299.99,
    discount: 26,
    rating: 4.5,
    reviews: 167,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Diseño compacto y funcional",
      "Correa ajustable y cómoda",
      "Múltiples compartimentos internos"
    ],
    sizes: ["Única"],
    colors: ["Marrón", "Negro"],
    description: "Bolso crossbody en color marrón. Diseño compacto y funcional, ideal para el día a día.",
    specs: {
      "Composición": "Cuero sintético",
      "Talla": "Única",
      "Peso": "0.4 kg",
      "Origen": "Importado",
      "Cuidado": "Limpiar con paño húmedo"
    }
  },
  {
    id: 11,
    name: "Zapatillas deportivas blancas",
    price: 2499.99,
    originalPrice: null,
    discount: 0,
    rating: 4.9,
    reviews: 231,
    category: "Zapatos",
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Diseño moderno y versátil",
      "Suela acolchada para mayor comodidad",
      "Material resistente y duradero"
    ],
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    colors: ["Blanco"],
    description: "Zapatillas deportivas en color blanco. Diseño moderno y cómodo, perfectas para el día a día.",
    specs: {
      "Composición": "Malla sintética y cuero",
      "Talla": "36-42",
      "Peso": "0.8 kg",
      "Origen": "Importado",
      "Cuidado": "Limpiar con paño húmedo"
    }
  },
  {
    id: 12,
    name: "Gafas de sol redondas doradas",
    price: 899.99,
    originalPrice: 1399.99,
    discount: 36,
    rating: 4.3,
    reviews: 88,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=750&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=750&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150&h=150&fit=crop&q=60"
    ],
    features: [
      "Montura dorada elegante y resistente",
      "Lentes UV400 protección solar",
      "Estilo retro y atemporal"
    ],
    sizes: ["Única"],
    colors: ["Dorado", "Plateado"],
    description: "Gafas de sol redondas con montura dorada. Estilo retro y elegante que protege tus ojos del sol.",
    specs: {
      "Composición": "Metal y cristal",
      "Talla": "Única",
      "Peso": "0.05 kg",
      "Origen": "Importado",
      "Cuidado": "Limpiar con paño especial"
    }
  }
];

// ========== STATE ==========
let cart = [];
let wishlist = [];
let compareList = [];
let activeCategory = 'Todas';
let currentView = 'home'; // home, detail, checkout, loading, error

const categories = ['Todas', ...new Set(products.map(p => p.category))];

// ========== RENDER PRODUCTS ==========
function productCardHtml(p) {
  const starsHtml = renderStars(p.rating);
  const originalPriceHtml = p.originalPrice
    ? `<span class="price-original">${p.originalPrice.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>`
    : '';
  const discountHtml = p.discount > 0
    ? `<div class="discount-badge">-${p.discount}%</div>`
    : '';
  const mainImage = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : p.image;

  return `
    <div class="product-card">
      <div class="product-img-wrapper" onclick="navigateToProductId(${p.id})">
        <img src="${mainImage}" alt="${p.name}" loading="lazy">
        ${discountHtml}
        ${soldBadgeHtml(p)}
        <div class="product-actions">
          <button class="product-action-btn" data-tooltip="Vista Rápida" onclick="event.stopPropagation(); quickView(${p.id})"><i class="fas fa-eye"></i></button>
          <button class="product-action-btn ${isInWishlist(p.id) ? 'wishlist-active' : ''}" data-tooltip="Favoritos" onclick="event.stopPropagation(); toggleWishlistBtn(this, ${p.id})"><i class="${isInWishlist(p.id) ? 'fas' : 'far'} fa-heart"></i></button>
          <button class="product-action-btn" data-tooltip="Comparar" onclick="event.stopPropagation(); addToCompare(${p.id}); openCompareModal()"><i class="fas fa-arrows-rotate"></i></button>
        </div>
        <button class="product-buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})"><i class="fas fa-shopping-cart"></i><span class="buy-btn-text">Agregar al carrito</span></button>
      </div>
      <div class="product-info">
        <div class="product-info-content">
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating">
            <span class="stars">${starsHtml}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
          <div class="product-price">
            <span class="price-current">$${p.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
            ${originalPriceHtml}
          </div>
        </div>
      </div>
    </div>`;
}

let homeProductsLimit = 100;
let lastHomeFilter = 'Todas';

function renderProducts(filter = 'Todas') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  // Si cambia el filtro, reiniciamos el límite a 100
  if (filter !== lastHomeFilter) {
    homeProductsLimit = 100;
    lastHomeFilter = filter;
  }

  const filtered = filter === 'Todas' ? [...products] : products.filter(p => p.category === filter);
  // Último producto subido primero (id mayor = más reciente)
  filtered.sort((a, b) => b.id - a.id);

  const loadMoreContainer = document.getElementById('loadMoreContainer');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-box-open"></i>
        <h3>No se encontraron productos</h3>
        <p>No hay productos en esta categoría</p>
      </div>
    `;
    if (loadMoreContainer) loadMoreContainer.style.display = 'none';
    return;
  }

  const visibleProducts = filtered.slice(0, homeProductsLimit);
  grid.innerHTML = visibleProducts.map(p => productCardHtml(p)).join('');

  if (loadMoreContainer) {
    if (homeProductsLimit < filtered.length) {
      loadMoreContainer.style.display = 'flex';
    } else {
      loadMoreContainer.style.display = 'none';
    }
  }
}

function loadMoreHomeProducts() {
  const grid = document.getElementById('productsGrid');
  const loadMoreContainer = document.getElementById('loadMoreContainer');
  if (!grid) return;

  const filtered = lastHomeFilter === 'Todas' ? [...products] : products.filter(p => p.category === lastHomeFilter);
  filtered.sort((a, b) => b.id - a.id);

  const start = homeProductsLimit;
  homeProductsLimit += 100;
  const nextBatch = filtered.slice(start, homeProductsLimit);

  if (nextBatch.length > 0) {
    grid.insertAdjacentHTML('beforeend', nextBatch.map(p => productCardHtml(p)).join(''));
  }

  if (loadMoreContainer) {
    if (homeProductsLimit < filtered.length) {
      loadMoreContainer.style.display = 'flex';
    } else {
      loadMoreContainer.style.display = 'none';
    }
  }
}

function renderCategoryProducts(category) {
  const grid = document.getElementById('categoryProductsGrid');
  if (!grid) return;

  const filtered = products.filter(p => p.category === category);
  // Último producto subido primero (id mayor = más reciente)
  filtered.sort((a, b) => b.id - a.id);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-box-open"></i>
        <h3>No se encontraron productos</h3>
        <p>No hay productos en esta categoría</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => productCardHtml(p)).join('');
}

function showAllCategories() {
  if (window.location.pathname !== '/categorias') {
    history.pushState({}, '', '/categorias');
  }
  const title = document.getElementById('categoryTitle');
  if (title) title.textContent = 'Todas las Categorías';
  const heroTitle = document.getElementById('categoryHeroTitle');
  if (heroTitle) heroTitle.textContent = 'Todas las Categorías';
  const heroCrumb = document.getElementById('categoryHeroCrumb');
  if (heroCrumb) heroCrumb.textContent = 'Categorías';
  const grid = document.getElementById('allCategoriesGrid');
  const productsGrid = document.getElementById('categoryProductsGrid');
  if (grid) {
    grid.style.display = 'grid';
    const fallbackImages = {
      'Blusas': 'https://images.unsplash.com/photo-1434389677669-e08b4cda3a23?w=300&h=300&fit=crop',
      'Faldas': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop',
      'Chaquetas': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop',
      'Camisetas': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
      'Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
      'Vestidos': 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=300&h=300&fit=crop',
      'Accesorios': 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=300&h=300&fit=crop',
      'Zapatos': 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=300&h=300&fit=crop',
    };
    grid.innerHTML = categories.filter(c => c !== 'Todas').map(cat => {
      const catData = allCategoriesData.find(c => c.name === cat);
      const img = (catData && catData.image) ? catData.image : (fallbackImages[cat] || 'https://placehold.co/300x300?text=' + encodeURIComponent(cat));
      return `
        <div class="category-card" onclick="navigateToCategory('${cat}')">
          <div class="category-img-wrapper">
            <img src="${img}" alt="${cat}">
            <span class="category-name">${cat}</span>
          </div>
        </div>
      `;
    }).join('');
  }
  if (productsGrid) productsGrid.style.display = 'none';
  showView('category');
}

function showCategoryPage(category) {
  activeCategory = category;
  const title = document.getElementById('categoryTitle');
  if (title) title.textContent = category;
  const heroTitle = document.getElementById('categoryHeroTitle');
  if (heroTitle) heroTitle.textContent = category;
  const heroCrumb = document.getElementById('categoryHeroCrumb');
  if (heroCrumb) heroCrumb.textContent = category;
  const allGrid = document.getElementById('allCategoriesGrid');
  if (allGrid) allGrid.style.display = 'none';
  const productsGrid = document.getElementById('categoryProductsGrid');
  if (productsGrid) productsGrid.style.display = 'grid';
  renderCategoryProducts(category);
  renderFilters();
  showView('category');
}

function navigateToCategory(category) {
  closeCategoriesAccordion();
  history.pushState({ category: category }, '', '/categoria/' + slugify(category));
  showCategoryPage(category);
}

function closeCategoriesAccordion() {
  const accordion = document.getElementById('categoriesAccordion');
  if (accordion) accordion.classList.remove('open');
}

// ========== RENDER STARS ==========
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (half) html += '★';
  for (let i = 0; i < empty; i++) html += '☆';
  return html;
}

// ========== RENDER FILTERS ==========
function renderFilters() {
  const container = document.getElementById('filterAccordion');
  if (!container) return;

  container.innerHTML = categories.map(cat => `
    <button class="filter-accordion-item ${cat === activeCategory ? 'active' : ''}" onclick="navigateToCategory('${cat}')">
      <span>${cat}</span>
      ${cat === activeCategory ? '<i class="fas fa-check"></i>' : ''}
    </button>
  `).join('');
}

function filterByCategory(category) {
  activeCategory = category;
  renderFilters();
  renderProducts(category);
  document.getElementById('filterDropdownText').textContent = category;
  toggleFilterDropdown();
}

// ========== FILTER DROPDOWN ==========
function toggleFilterDropdown() {
  const dropdown = document.getElementById('filterDropdown');
  if (!dropdown) return;
  dropdown.classList.toggle('open');
}

function closeFilterDropdown(e) {
  const dropdown = document.getElementById('filterDropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
  }
}

// ========== CART ==========
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  renderCartPanel();

  const btn = event.target.closest('.product-buy-btn') || event.target.closest('.detail-add-cart') || event.target.closest('.cmp-cart');
  if (btn) {
    const originalText = btn.querySelector('.buy-btn-text');
    if (originalText) {
      originalText.textContent = '¡Agregado!';
    } else {
      btn.textContent = '¡Agregado!';
    }
    btn.style.background = '#27ae60';
    setTimeout(() => {
      if (originalText) {
        originalText.textContent = 'Agregar al carrito';
      } else {
        btn.textContent = 'Agregar al carrito';
      }
      btn.style.background = '';
    }, 1200);
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
  renderCartPanel();
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCartUI();
  renderCartPanel();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const countEl = document.querySelector('.cart-count');
  if (countEl) countEl.textContent = getCartCount();
  updateBottomCartCount();
}

function renderCartPanel() {
  const panel = document.getElementById('cartPanel');
  const items = document.getElementById('cartItems');
  const total = document.getElementById('cartTotal');
  if (!panel || !items || !total) return;

  if (cart.length === 0) {
    items.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <p>Tu carrito está vacío</p>
      </div>
    `;
    total.textContent = '$0.00';
    return;
  }

  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-price">$${item.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
        <div class="cart-item-qty">
          <button onclick="updateCartQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  total.textContent = `$${getCartTotal().toLocaleString('es-AR', {minimumFractionDigits: 2})}`;
}

function toggleCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (!panel || !overlay) return;

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  } else {
    renderCartPanel();
    panel.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

// ========== WISHLIST ==========
function toggleWishlistPanel() {
  const panel = document.getElementById('wishlistPanel');
  if (!panel) return;

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    document.body.style.overflow = '';
  } else {
    renderWishlistPanel();
    panel.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function addToWishlist(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = wishlist.find(item => item.id === id);
  if (existing) {
    removeFromWishlist(id);
    return;
  }

  wishlist.push({ ...product });
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderWishlistPanel();
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item.id !== id);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderWishlistPanel();
}

function isInWishlist(id) {
  return wishlist.some(item => item.id === id);
}

function toggleWishlistBtn(btn, id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = wishlist.find(item => item.id === id);
  const icon = btn.querySelector('i');

  if (existing) {
    wishlist = wishlist.filter(item => item.id !== id);
    btn.classList.remove('wishlist-active');
    icon.classList.remove('fas');
    icon.classList.add('far');
  } else {
    wishlist.push({ ...product });
    btn.classList.add('wishlist-active');
    icon.classList.remove('far');
    icon.classList.add('fas');
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderWishlistPanel();
}

function quickView(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  showDetail(id);
}

function toggleDetailWishlist(id) {
  addToWishlist(id);
  const link = document.getElementById('detailWishlistLink');
  if (link) {
    if (isInWishlist(id)) {
      link.innerHTML = '<i class="fas fa-heart" style="color:#e74c3c"></i> En favoritos';
    } else {
      link.innerHTML = '<i class="far fa-heart"></i> Agregar a favoritos';
    }
  }
}

function updateWishlistUI() {
  const countEl = document.querySelector('.wishlist-count');
  if (countEl) countEl.textContent = wishlist.length;
}

function addToCompare(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = compareList.find(item => item.id === id);
  if (existing) {
    compareList = compareList.filter(item => item.id !== id);
  } else {
    if (compareList.length >= 4) {
      alert('Solo puedes comparar hasta 4 productos');
      return;
    }
    compareList.push({ ...product });
  }
  localStorage.setItem('compareList', JSON.stringify(compareList));
  updateCompareUI();
  refreshDetailCompareLink();
}

function refreshDetailCompareLink() {
  const link = document.getElementById('detailCompareLink');
  if (!link || !currentDetailProduct) return;
  if (isInCompare(currentDetailProduct.id)) {
    link.innerHTML = '<i class="fas fa-exchange-alt" style="color:#cb354e"></i> En comparación';
  } else {
    link.innerHTML = '<i class="fas fa-exchange-alt"></i> Agregar para comparar';
  }
}

function isInCompare(id) {
  return compareList.some(item => item.id === id);
}

function toggleDetailCompare(id) {
  if (!isInCompare(id)) {
    addToCompare(id);
  }
  const link = document.getElementById('detailCompareLink');
  if (link) {
    if (isInCompare(id)) {
      link.innerHTML = '<i class="fas fa-exchange-alt" style="color:#cb354e"></i> En comparación';
    } else {
      link.innerHTML = '<i class="fas fa-exchange-alt"></i> Agregar para comparar';
    }
  }
  openCompareModal();
}

function updateCompareUI() {
  const countEl = document.querySelector('.compare-count');
  if (countEl) countEl.textContent = compareList.length;

  const viewBtn = document.getElementById('compareViewBtn');
  if (viewBtn) {
    if (compareList.length < 2) {
      viewBtn.disabled = true;
      viewBtn.style.opacity = '0.5';
      viewBtn.style.cursor = 'not-allowed';
    } else {
      viewBtn.disabled = false;
      viewBtn.style.opacity = '1';
      viewBtn.style.cursor = 'pointer';
    }
  }
}

function toggleComparePanel() {
  const panel = document.getElementById('comparePanel');
  if (panel) panel.classList.toggle('open');
  renderComparePanel();
}

function renderComparePanel() {
  const container = document.getElementById('compareItems');
  if (!container) return;

  if (compareList.length === 0) {
    container.innerHTML = '<p class="empty-text" style="padding:20px;text-align:center;color:#999">No hay productos para comparar.</p>';
    return;
  }

  container.innerHTML = compareList.map(p =>
    '<div class="compare-item">' +
      '<button class="compare-remove" onclick="addToCompare(' + p.id + '); renderComparePanel()"><i class="fas fa-times"></i></button>' +
      '<img src="' + p.image + '" alt="' + p.name + '" class="compare-item-img">' +
      '<p class="compare-item-name">' + p.name + '</p>' +
      '<p class="compare-item-price">$' + parseFloat(p.price).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</p>' +
    '</div>'
  ).join('');
}

function openCompareModal() {
  const modal = document.getElementById('compareModal');
  const body = document.getElementById('compareModalBody');
  if (!modal || !body) return;

  if (compareList.length < 1) {
    modal.style.display = 'none';
    return;
  }

  const data = compareList.map(p => {
    const price = p.price ? '$' + parseFloat(p.price).toLocaleString('es-AR', {minimumFractionDigits:2}) : '-';
    const orig = p.originalPrice ? '$' + parseFloat(p.originalPrice).toLocaleString('es-AR', {minimumFractionDigits:2}) : '';
    const disc = p.discount ? '-' + p.discount + '%' : '';
    const rating = p.rating ? '★ ' + p.rating : '-';
    const reviews = p.reviews ? ' (' + p.reviews + ' reseñas)' : '';
    const desc = p.description ? p.description : 'Sin descripción';
    return {
      id: p.id,
      image: '<img src="' + (p.image || '') + '" alt="' + (p.name || '') + '">',
      name: p.name || '',
      price: price + (orig ? '<span class="cmp-orig">' + orig + '</span>' : '') + (disc ? '<span class="cmp-disc">' + disc + '</span>' : ''),
      rating: rating + reviews,
      category: p.category || '-',
      description: desc.length > 160 ? desc.substring(0, 160) + '...' : desc,
      actions: '<button class="cmp-cart" onclick="addToCart(' + p.id + ')">Agregar al carrito</button>' +
               '<button class="cmp-del" onclick="addToCompare(' + p.id + '); openCompareModal();">Eliminar</button>'
    };
  });

  const cell = key => data.map(d => '<td class="cmp-cell">' + d[key] + '</td>').join('');

  const html =
    '<table class="compare-table"><tbody>' +
      '<tr><th class="row-label">Imagen</th>' + cell('image') + '</tr>' +
      '<tr><th class="row-label">Nombre</th>' + cell('name') + '</tr>' +
      '<tr><th class="row-label">Precio</th>' + cell('price') + '</tr>' +
      '<tr><th class="row-label">Rating</th>' + cell('rating') + '</tr>' +
      '<tr><th class="row-label">Categoría</th>' + cell('category') + '</tr>' +
      '<tr><th class="row-label">Descripción</th>' + cell('description') + '</tr>' +
      '<tr><th class="row-label">Acciones</th>' + cell('actions') + '</tr>' +
    '</tbody></table>';

  body.innerHTML = html;
  modal.style.display = 'flex';
}

function closeCompareModal() {
  const modal = document.getElementById('compareModal');
  if (modal) modal.style.display = 'none';
}

function renderWishlistPanel() {
  const items = document.getElementById('wishlistItems');
  if (!items) return;

  if (wishlist.length === 0) {
    items.innerHTML = `
      <div class="wishlist-empty">
        <i class="fas fa-heart"></i>
        <p>Tu lista de favoritos está vacía</p>
      </div>
    `;
    return;
  }

  items.innerHTML = wishlist.map(p => `
    <div class="wishlist-item">
      <img src="${p.image}" alt="${p.name}" class="wishlist-item-img" onclick="navigateToProductId(${p.id}); toggleWishlistPanel();">
      <div class="wishlist-item-info">
        <div class="wishlist-item-name">${p.name}</div>
        <div class="wishlist-item-price">$${p.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</div>
      </div>
      <button class="wishlist-item-remove" onclick="removeFromWishlist(${p.id})">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

// ========== PRODUCT DETAIL ==========
let currentDetailImages = [];
let currentDetailMainIndex = 0;
let currentDetailProduct = null;

function showDetail(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  currentDetailProduct = product;
  currentDetailImages = product.images;
  currentDetailMainIndex = 0;
  detailQty = 1;
  console.info(`[stock] Producto ${product.id} "${String(product.name || '').slice(0, 40)}": stock=${product.stock} → máximo=${getProductMaxQty(product)}`);

  const container = document.getElementById('productDetail');
  if (!container) return;

  const starsHtml = renderStars(product.rating);
  const originalPriceHtml = product.originalPrice
    ? `<sup class="detail-price-original">$${product.originalPrice.toLocaleString('en-US', {minimumFractionDigits: 2})}</sup>`
    : '';
  const discountHtml = product.discount > 0
    ? `<span class="detail-discount">Save ${product.discount}%</span>`
    : '';

  const featuresHtml = product.features
    ? product.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')
    : '';

  const sizesHtml = product.sizes
    ? product.sizes.map((s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`).join('')
    : '';

  const colorsHtml = product.colors
    ? product.colors.map((c, i) => `<button class="color-btn ${i === 0 ? 'active' : ''}" onclick="selectColor(this)">${c}</button>`).join('')
    : '';

  const specsHtml = product.specs
    ? Object.entries(product.specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')
    : '';

  // Productos de la misma categoría (excluyendo el actual); si no hay, muestra los últimos
  let related = products.filter(p => p.category === product.category && p.id !== product.id);
  if (related.length === 0) {
    related = products.filter(p => p.id !== product.id).slice(0, 5);
  }
  const relatedHtml = related.map(p => {
    const starsHtml = renderStars(p.rating);
    const origPriceHtml = p.originalPrice
      ? `<span class="price-original">${p.originalPrice.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>`
      : '';
    const discHtml = p.discount > 0
      ? `<div class="discount-badge">-${p.discount}%</div>`
      : '';
    const mainImage = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : p.image;

    return `
      <div class="product-card">
        <div class="product-img-wrapper" onclick="navigateToProductId(${p.id})">
          <img src="${mainImage}" alt="${p.name}" loading="lazy">
          ${discHtml}
          ${soldBadgeHtml(p)}
          <div class="product-actions">
            <button class="product-action-btn" data-tooltip="Vista Rápida" onclick="event.stopPropagation(); quickView(${p.id})"><i class="fas fa-eye"></i></button>
            <button class="product-action-btn ${isInWishlist(p.id) ? 'wishlist-active' : ''}" data-tooltip="Favoritos" onclick="event.stopPropagation(); toggleWishlistBtn(this, ${p.id})"><i class="${isInWishlist(p.id) ? 'fas' : 'far'} fa-heart"></i></button>
            <button class="product-action-btn" data-tooltip="Comparar" onclick="event.stopPropagation(); addToCompare(${p.id}); openCompareModal()"><i class="fas fa-arrows-rotate"></i></button>
          </div>
          <button class="product-buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})"><i class="fas fa-shopping-cart"></i><span class="buy-btn-text">Agregar al carrito</span></button>
        </div>
        <div class="product-info">
          <div class="product-info-content">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-rating">
              <span class="stars">${starsHtml}</span>
              <span class="rating-count">(${p.reviews})</span>
            </div>
            <div class="product-price">
              <span class="price-current">$${p.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
              ${origPriceHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="detail-main">
      <div class="detail-gallery">
        <div class="detail-thumbnails">
          ${product.images.map((img, i) => `
            <div class="detail-thumb ${i === 0 ? 'active' : ''}" onclick="changeDetailImg(${i})">
              <img src="${img}" alt="Vista ${i + 1}">
            </div>
          `).join('')}
        </div>
        <div class="detail-main-img-wrapper">
          <button class="gallery-arrow gallery-prev" onclick="prevDetailImg()"><i class="fas fa-chevron-left"></i></button>
          <button class="mobile-img-arrow mobile-img-prev" onclick="prevDetailImg()"><i class="fas fa-chevron-left"></i></button>
          <img src="${product.images[0]}" alt="${product.name}" id="detailMainImg">
          ${soldBadgeHtml(product)}
          <button class="gallery-arrow gallery-next" onclick="nextDetailImg()"><i class="fas fa-chevron-right"></i></button>
          <button class="mobile-img-arrow mobile-img-next" onclick="nextDetailImg()"><i class="fas fa-chevron-right"></i></button>
        </div>
      </div>

      <div class="detail-info">
        <span class="detail-category">${product.category}</span>
        <h1 class="detail-name">${product.name}</h1>
        <div class="detail-price-row">
          <span class="detail-price-current">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
          ${originalPriceHtml}
          ${discountHtml}
        </div>
        <div class="detail-rating">
          <span class="stars">${starsHtml}</span>
          <span class="rating-count">(${product.reviews} reviews)</span>
        </div>

        <ul class="detail-features">${featuresHtml}</ul>

        <div class="detail-options">
          ${product.show_sizes !== false && sizesHtml ? `
          <div class="detail-option-group">
            <label>Talla:</label>
            <div class="size-options">${sizesHtml}</div>
          </div>` : ''}
          ${product.show_colors !== false && colorsHtml ? `
          <div class="detail-option-group">
            <label>Color:</label>
            <div class="color-options">${colorsHtml}</div>
          </div>` : ''}
        </div>

        <div class="detail-qty-row">
          <label>Cantidad:</label>
          <div class="qty-selector">
            <button type="button" id="detailQtyMinus" onclick="changeDetailQty(-1)" aria-label="Restar cantidad">-</button>
            <span id="detailQty">1</span>
            <button type="button" id="detailQtyPlus" onclick="changeDetailQty(1)" aria-label="Sumar cantidad">+</button>
          </div>
          <span class="detail-total-price" id="detailTotalPrice">$${product.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
        </div>

        <div class="detail-actions">
          <button class="detail-add-cart" onclick="addToCart(${product.id})">Agregar al carrito</button>
        </div>
        <button class="detail-buy-now" onclick="addToCart(${product.id}); openCheckout(false)">Comprar ahora</button>
        <button class="detail-whatsapp-btn" onclick="askAboutProduct(${product.id})"><i class="fab fa-whatsapp"></i> Preguntar sobre este producto</button>

        <div class="detail-links">
          <a href="#" id="detailWishlistLink" onclick="event.preventDefault(); toggleDetailWishlist(${product.id})"><i class="far fa-heart"></i> Agregar a favoritos</a>
          <a href="#" id="detailCompareLink" onclick="event.preventDefault(); toggleDetailCompare(${product.id})"><i class="fas fa-exchange-alt"></i> Agregar para comparar</a>
        </div>

        <div class="detail-share">
          <span>Compartir:</span>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}" target="_blank" rel="noopener"><i class="fab fa-facebook-f"></i></a>
          <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(product.name)}&url=${encodeURIComponent(window.location.href)}" target="_blank" rel="noopener"><i class="fab fa-twitter"></i></a>
          <a href="https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&description=${encodeURIComponent(product.name)}" target="_blank" rel="noopener"><i class="fab fa-pinterest"></i></a>
          <a href="#" onclick="event.preventDefault(); copyLink()"><i class="fab fa-instagram"></i></a>
          <a href="https://wa.me/?text=${encodeURIComponent('Te comparto este producto: ' + product.name + ' - ' + window.location.href)}" target="_blank" rel="noopener" title="Compartir por WhatsApp"><i class="fab fa-whatsapp"></i></a>
        </div>

        <div class="detail-info-items">
          <div class="info-item"><i class="fas fa-truck"></i> Envío gratis y devoluciones - Disponible en pedidos superiores a $350</div>
          <div class="info-item"><i class="fas fa-clock"></i> Entrega estimada - Los pedidos se despachan normalmente en 24 horas</div>
          <div class="info-item"><i class="fas fa-shield-alt"></i> Política de seguridad - Protección de primer nivel para tus datos y transacciones</div>
        </div>
      </div>
    </div>

    <div class="detail-tabs">
      <div class="tabs-header">
        <button class="tab-btn active" onclick="switchTab('desc', this)">Descripción</button>
        <button class="tab-btn" onclick="switchTab('specs', this)">Detalles del producto</button>
        <button class="tab-btn" onclick="switchTab('reviews', this); loadProductReviews(${product.id})">Valoraciones (${product.reviews})</button>
      </div>
      <div class="tab-content active" id="tab-desc">
        <p>${product.description}</p>
      </div>
      <div class="tab-content" id="tab-specs">
        <table class="specs-table">
          <tbody>${specsHtml}</tbody>
        </table>
      </div>
      <div class="tab-content" id="tab-reviews">
        <div id="reviewsContainer">Cargando valoraciones...</div>
      </div>
    </div>

    <div class="detail-related">
      <div class="related-header">
        <h2>También te puede gustar</h2>
        <div class="related-arrows">
          <button class="carousel-btn related-prev" id="relatedPrevTop"><i class="fas fa-chevron-left"></i></button>
          <button class="carousel-btn related-next" id="relatedNextTop"><i class="fas fa-chevron-right"></i></button>
        </div>
      </div>
      <div class="related-carousel">
        <button class="carousel-btn carousel-prev related-prev" id="relatedPrev"><i class="fas fa-chevron-left"></i></button>
        <div class="related-grid" id="relatedGrid">${relatedHtml}</div>
        <button class="carousel-btn carousel-next related-next" id="relatedNext"><i class="fas fa-chevron-right"></i></button>
      </div>
    </div>
  `;

  showView('detail');
  updateQtyControls();
  initRelatedCarousel();
}

function copyLink() {
  const url = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    alert('Enlace copiado al portapapeles');
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('Enlace copiado al portapapeles');
  });
}

// ========== REVIEWS ==========
let currentReviewProductId = null;

async function loadProductReviews(productId) {
  currentReviewProductId = productId;
  const container = document.getElementById('reviewsContainer');
  if (!container) return;
  container.innerHTML = 'Cargando valoraciones...';
  try {
    const data = await apiGet('/products/' + productId + '/reviews');
    let html = '<div class="reviews-summary">';
    html += `<div class="reviews-avg"><span class="reviews-avg-number">${data.avg_rating.toFixed(1)}</span>`;
    html += `<div class="reviews-avg-stars">${renderStars(data.avg_rating)}</div>`;
    html += `<span class="reviews-avg-count">${data.review_count} valoración(es)</span></div>`;
    html += '</div>';

    if (data.reviews.length === 0) {
      html += '<p class="reviews-empty">No hay valoraciones todavía. Sé el primero en valorar.</p>';
    } else {
      html += '<div class="reviews-list">';
      data.reviews.forEach(r => {
        html += '<div class="review-item">';
        html += '<div class="review-header">';
        html += `<span class="review-stars">${renderStars(r.rating)}</span>`;
        html += `<span class="review-author">${escapeHtml(r.user_name)}</span>`;
        html += `<span class="review-date">${new Date(r.created_at).toLocaleDateString('es-ES')}</span>`;
        html += '</div>';
        if (r.title) html += `<strong class="review-title">${escapeHtml(r.title)}</strong>`;
        if (r.comment) html += `<p class="review-comment">${escapeHtml(r.comment)}</p>`;
        html += '</div>';
      });
      html += '</div>';
    }

    html += '<div class="review-form-wrapper">';
    html += '<h3>Escribir una valoración</h3>';
    if (currentUser) {
      html += '<form class="review-form" onsubmit="return submitReview(event)">';
      html += '<input type="hidden" id="reviewProductId" value="' + productId + '">';
      html += '<div class="review-form-row"><label>Nombre *</label><input type="text" id="reviewName" value="' + escapeHtml(currentUser.name || '') + '" readonly style="background:#f0f0f0"></div>';
      html += '<div class="review-form-row"><label>Email</label><input type="email" id="reviewEmail" value="' + escapeHtml(currentUser.email || '') + '" readonly style="background:#f0f0f0"></div>';
      html += '<div class="review-form-row"><label>Valoración *</label><div class="review-star-input">';
      for (let i = 5; i >= 1; i--) {
        html += `<input type="radio" name="reviewRating" id="star${i}" value="${i}"><label for="star${i}" class="star-label">★</label>`;
      }
      html += '</div></div>';
      html += '<div class="review-form-row"><label>Título</label><input type="text" id="reviewTitle"></div>';
      html += '<div class="review-form-row"><label>Comentario</label><textarea id="reviewComment" rows="4"></textarea></div>';
      html += '<button type="submit" class="review-submit-btn">Enviar valoración</button>';
      html += '</form>';
    } else {
      html += '<p class="reviews-login-msg">Debes <a href="#" onclick="toggleLoginPanel(); return false">iniciar sesión</a> para escribir una valoración.</p>';
    }
    html += '</div>';

    container.innerHTML = html;
  } catch (e) {
    container.innerHTML = '<p class="reviews-empty">Error al cargar valoraciones.</p>';
  }
}

async function submitReview(e) {
  e.preventDefault();
  const productId = document.getElementById('reviewProductId').value;
  const user_name = document.getElementById('reviewName').value.trim();
  const email = document.getElementById('reviewEmail').value.trim();
  const ratingEl = document.querySelector('input[name="reviewRating"]:checked');
  const rating = ratingEl ? parseInt(ratingEl.value) : 0;
  const title = document.getElementById('reviewTitle').value.trim();
  const comment = document.getElementById('reviewComment').value.trim();

  if (!user_name) { alert('Por favor ingresa tu nombre'); return false; }
  if (!rating) { alert('Por favor selecciona una valoración'); return false; }

  try {
    const result = await apiPost('/products/' + productId + '/reviews', { user_name, email, rating, title, comment });
    if (result) {
      alert('¡Gracias por tu valoración!');
      loadProductReviews(productId);
    }
  } catch (e) {
    alert('Error al enviar la valoración');
  }
  return false;
}

// ========== URL PRODUCT ROUTING ==========
function slugify(text) {
  return String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}


function getProductUrl(product) {
  const cat = slugify(product.category) || 'productos';
  const name = slugify(product.name) || 'producto';
  return '/' + cat + '/' + name + '-' + product.id;
}

function navigateToProductId(id) {
  const p = products.find(x => x.id === id);
  if (!p) { openProductById(id); return; }
  history.pushState({ productId: id }, '', getProductUrl(p));
  showDetail(id);
}

function openProductById(id) {
  apiGet('/products/' + id).then(p => {
    if (!p) { window.location.href = '/'; return; }
    const images = (p.images && Array.isArray(p.images) && p.images.length)
      ? p.images
      : (p.image ? [p.image] : []);
    if (!products.find(x => x.id === p.id)) {
      products.push({
        id: p.id,
        name: p.name,
        price: parseFloat(p.price),
        originalPrice: p.original_price ? parseFloat(p.original_price) : null,
        discount: p.discount,
    rating: p.rating != null ? parseFloat(p.rating) : 0,
        reviews: p.reviews || 0,
        category: p.category,
        image: images[0] || '',
        images: images,
        features: ["Tejido de alta calidad", "Diseño moderno y cómodo", "Perfecto para el día a día"],
        sizes: (p.sizes && typeof p.sizes === 'string' && p.sizes.trim()) ? p.sizes.split(',').map(s => s.trim()) : ["S", "M", "L", "XL"],
        colors: (p.colors && typeof p.colors === 'string' && p.colors.trim()) ? p.colors.split(',').map(c => c.trim()) : ["Negro", "Blanco"],
        show_sizes: p.show_sizes !== false,
        show_colors: p.show_colors !== false,
        sold: p.sold === true || p.sold === 'true' || p.sold === 1,
        stock: toStock(p.stock),
        description: p.description,
        specs: { "Composición": "Textil", "Talla": p.sizes || '', "Peso": "0.3 kg", "Origen": "Estados Unidos" }
      });
    }
    history.pushState({ productId: p.id }, '', getProductUrl(p));
    showDetail(p.id);
  });
}

function handleRoute() {
  const path = window.location.pathname;
  if (path === '/' || path === '' || path === '/index.html' || path === '/index.html/') {
    showView('home');
    return true;
  }
  if (path === '/categorias') {
    showAllCategories();
    return true;
  }
  if (path === '/micuenta') {
    toggleLoginPanel();
    return true;
  }
  if (path === '/contacto') {
    showContact();
    return true;
  }
  const catMatch = path.match(/^\/([^\/]+)\/([^\/]+)-(\d+)\/?$/);
  if (catMatch) {
    const id = parseInt(catMatch[3], 10);
    if (products.length) {
      const p = products.find(x => x.id === id);
      if (p) { showDetail(id); return true; }
    }
    setTimeout(handleRoute, 200);
    return true;
  }
  const catOnly = path.match(/^\/categoria\/([^\/]+)\/?$/);
  if (catOnly) {
    const slug = catOnly[1];
    const cat = categories.find(c => slugify(c) === slug);
    if (cat && cat !== 'Todas') {
      if (products.length) {
        showCategoryPage(cat);
      } else {
        setTimeout(handleRoute, 200);
      }
      return true;
    }
  }
  return false;
}

window.addEventListener('popstate', () => {
  if (window.location.pathname === '/admin') return;
  handleRoute();
});

function goHome() {
  if (window.location.pathname !== '/') {
    history.pushState({}, '', '/');
  }
  showView('home');
}

function showContact() {
  if (window.location.pathname !== '/contacto') {
    history.pushState({}, '', '/contacto');
  }
  showView('contact');
}

let detailQty = 1;

// Devuelve el producto del detalle SIEMPRE desde el array vivo de productos.
// Evita quedarse con una copia vieja (localStorage / caché) que puede no tener "stock".
function getDetailProduct() {
  if (!currentDetailProduct) return null;
  return products.find(p => p.id === currentDetailProduct.id) || currentDetailProduct;
}

// Devuelve cuántas unidades se pueden llevar como máximo según el stock del producto.
// Sin stock definido (o stock 0) la cantidad queda fija en 1.
function getProductMaxQty(product) {
  if (!product) return 1;
  const raw = product.stock;
  if (raw === null || raw === undefined || raw === '') return 1;
  const stock = Number(raw);
  if (!Number.isFinite(stock)) return 1;
  return Math.max(1, Math.floor(stock));
}

function changeDetailQty(delta) {
  const max = getProductMaxQty(getDetailProduct());
  // Se limita entre 1 y el stock disponible (si el stock es 0 o no existe, queda en 1)
  detailQty = Math.min(max, Math.max(1, detailQty + delta));
  updateQtyControls();
}

// Actualiza botones -, +, la cantidad visible y el total
function updateQtyControls() {
  const max = getProductMaxQty(getDetailProduct());
  const qtyEl = document.getElementById('detailQty');
  const minusBtn = document.getElementById('detailQtyMinus');
  const plusBtn = document.getElementById('detailQtyPlus');

  // Re-valida la cantidad contra el stock vigente
  detailQty = Math.min(Math.max(1, detailQty || 1), max);

  if (qtyEl) qtyEl.textContent = detailQty;
  if (minusBtn) minusBtn.disabled = detailQty <= 1;
  if (plusBtn) plusBtn.disabled = detailQty >= max;

  updateDetailTotalPrice();
}

function updateDetailTotalPrice() {
  const el = document.getElementById('detailTotalPrice');
  const product = getDetailProduct();
  if (!el || !product) return;
  const total = product.price * detailQty;
  el.textContent = `$${total.toLocaleString('es-AR', {minimumFractionDigits: 2})}`;
}

function selectSize(btn) {
  btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function selectColor(btn) {
  btn.parentElement.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

function prevDetailImg() {
  if (currentDetailMainIndex > 0) {
    changeDetailImg(currentDetailMainIndex - 1);
  }
}

function nextDetailImg() {
  if (currentDetailMainIndex < currentDetailImages.length - 1) {
    changeDetailImg(currentDetailMainIndex + 1);
  }
}

function changeDetailImg(index) {
  currentDetailMainIndex = index;
  const mainImg = document.getElementById('detailMainImg');
  const thumbs = document.querySelectorAll('.detail-thumb');

  if (mainImg) {
    mainImg.src = currentDetailImages[index];
  }
  thumbs.forEach((t, i) => t.classList.toggle('active', i === index));
}

// ========== VIEW MANAGEMENT ==========
function showView(view) {
  currentView = view;
  localStorage.setItem('currentView', view);
  const views = ['homeView', 'detailView', 'checkoutView', 'loadingView', 'errorView', 'loginView', 'userPanelView', 'adminView', 'adminLoginView', 'categoryView', 'contactView'];
  views.forEach(v => {
    const el = document.getElementById(v);
    if (el) el.style.display = 'none';
  });

  const target = document.getElementById(view + 'View');
  if (target) target.style.display = '';

  const isAdmin = view === 'admin' || view === 'adminLogin';
  document.body.classList.toggle('admin-mode', isAdmin);
  const displayStyle = isAdmin ? 'none' : '';
  
  const header = document.querySelector('.header');
  const navbar = document.querySelector('.navbar');
  const footer = document.querySelector('.footer');
  const bottomNav = document.getElementById('bottomNav');
  
  if (header) header.style.display = displayStyle;
  if (navbar) navbar.style.display = displayStyle;
  if (footer) footer.style.display = displayStyle;
  if (bottomNav) bottomNav.style.display = displayStyle;

  if (view === 'login') {
    showLoginView();
  } else if (view === 'userPanel') {
    updateUserPanel();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });

  // Close mobile menu on navigation
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) mobileNav.classList.remove('open');
}

function showLoading() {
  showView('loading');
  setTimeout(() => {
    showView('home');
  }, 2000);
}

function showError() {
  showView('error');
}

function retryLoad() {
  showLoading();
}

// ========== CHECKOUT ==========
function showCheckout() {
  if (cart.length === 0) {
    return;
  }
  populateCheckoutUserData();
  renderCheckoutSummary();
  resetCheckoutDeliveryStep();
  restoreCheckoutStep2();
  showView('checkout');
  if (currentUser) {
    document.getElementById('checkoutUserData').style.display = 'block';
    document.getElementById('checkoutEditForm').style.display = 'none';
    const changeBtn = document.getElementById('checkoutChangeBtn');
    if (changeBtn) changeBtn.style.display = 'inline-flex';
  } else {
    document.getElementById('checkoutUserData').style.display = 'none';
    document.getElementById('checkoutEditForm').style.display = 'block';
    const changeBtn = document.getElementById('checkoutChangeBtn');
    if (changeBtn) changeBtn.style.display = 'none';
  }
}

let checkoutDeliveryMethod = null; // 'store' | 'home'

// La leyenda del botón de domicilio es fija: "Entrega a domicilio"
function updateDeliveryHomeLabel() {
  const homeBtn = document.getElementById('deliveryOptionHome');
  if (!homeBtn) return;
  const label = homeBtn.querySelector('.delivery-option-label');
  if (label) label.textContent = 'Entrega a domicilio';
}

// Quita la dirección visible del paso 2 (p. ej. al cambiar de usuario en el paso 1)
function clearCheckoutAddressSelection() {
  selectedCheckoutAddrData = null;
  const saved = document.getElementById('checkoutAddressSaved');
  if (saved) {
    saved.style.display = 'none';
    delete saved.dataset.hasAddress;
  }
  const changeBtn = document.getElementById('checkoutAddressChangeBtn');
  if (changeBtn) changeBtn.style.display = 'none';
  const empty = document.getElementById('checkoutAddressEmpty');
  if (empty) empty.style.display = 'none';
  updateDeliveryHomeLabel();
  renderCheckoutSummary();
}

function resetCheckoutDeliveryStep() {
  checkoutDeliveryMethod = null;
  selectedCheckoutAddrData = null;
  const storeBtn = document.getElementById('deliveryOptionStore');
  const homeBtn = document.getElementById('deliveryOptionHome');
  if (storeBtn) storeBtn.classList.remove('active');
  if (homeBtn) homeBtn.classList.remove('active');
  const storeInfo = document.getElementById('checkoutStoreInfo');
  if (storeInfo) storeInfo.style.display = 'none';
  const empty = document.getElementById('checkoutAddressEmpty');
  const saved = document.getElementById('checkoutAddressSaved');
  const changeBtn = document.getElementById('checkoutAddressChangeBtn');
  if (saved) {
    saved.style.display = 'none';
    delete saved.dataset.hasAddress;
  }
  if (empty) empty.style.display = 'none';
  if (changeBtn) changeBtn.style.display = 'none';
  updateDeliveryHomeLabel();
  renderCheckoutSummary();
}

// La leyenda e icono de "Pago al recibir" cambian según el método de entrega:
// - Recoger en tienda → 📦 y pago al despachador en la tienda
// - Entrega a domicilio → 🚚 (original) y pago al repartidor en la puerta
function updateCashInfoForDelivery(method) {
  const box = document.getElementById('checkoutCashInfo');
  if (!box) return;
  const icon = box.querySelector('.cash-info-icon');
  const text = box.querySelector('p');
  if (method === 'store') {
    if (icon) icon.innerHTML = '📦';
    if (text) {
      text.textContent = 'Realiza tu pago en efectivo o con tarjeta débito/crédito al despachador al momento de recibir tu pedido en nuestra tienda, si tienes una duda mandanos un mensaje.';
    }
  } else {
    if (icon) icon.innerHTML = '<i class="fas fa-truck"></i>';
    if (text) {
      text.textContent = 'Realiza tu pago en efectivo o con tarjeta débito/crédito al repartidor al momento de recibir tu pedido en la puerta de tu hogar u oficina.';
    }
  }
}

function selectDeliveryMethod(method, openAddressModal = true) {
  checkoutDeliveryMethod = method;
  const storeBtn = document.getElementById('deliveryOptionStore');
  const homeBtn = document.getElementById('deliveryOptionHome');
  const storeInfo = document.getElementById('checkoutStoreInfo');
  const empty = document.getElementById('checkoutAddressEmpty');
  const saved = document.getElementById('checkoutAddressSaved');
  const changeBtn = document.getElementById('checkoutAddressChangeBtn');

  // Ajustar la info de "Pago al recibir" al método elegido
  updateCashInfoForDelivery(method);

  if (method === 'store') {
    // Recoger en tienda: se marca y se pasa directo al paso 3.
    // La dirección cargada se conserva (solo se oculta la tarjeta).
    if (storeBtn) storeBtn.classList.add('active');
    if (homeBtn) homeBtn.classList.remove('active');
    if (storeInfo) storeInfo.style.display = 'block';
    if (saved) saved.style.display = 'none';
    if (empty) empty.style.display = 'none';
    if (changeBtn) changeBtn.style.display = 'none';
    updateDeliveryHomeLabel();
    renderCheckoutSummary();
  } else {
    // Entregar a domicilio
    if (homeBtn) homeBtn.classList.add('active');
    if (storeBtn) storeBtn.classList.remove('active');
    if (storeInfo) storeInfo.style.display = 'none';
    const hasAddress = !!(saved && saved.dataset.hasAddress === 'true' && selectedCheckoutAddrData);
    if (hasAddress) {
      // Ya existe una dirección: se conserva visible y el botón permite agregar otra
      saved.style.display = 'block';
      if (empty) empty.style.display = 'none';
      if (changeBtn) changeBtn.style.display = 'inline-flex';
    } else if (saved) {
      saved.style.display = 'none';
    }
    if (openAddressModal) {
      // Si ya hay direcciones guardadas, abrir la lista para elegir cualquiera
      // (y sumar otra con el botón "Nueva dirección"). Si no hay, abrir el
      // formulario "Agregar direccion de entrega".
      const userId = currentUser ? currentUser.id || currentUser.email : 'guest';
      let savedAddresses = [];
      try {
        savedAddresses = JSON.parse(localStorage.getItem('userAddresses_' + userId) || '[]');
      } catch (e) {
        savedAddresses = [];
      }
      if (savedAddresses.length > 0 && currentUser) {
        showCheckoutAddressModal();
      } else {
        showCheckoutAddressForm(hasAddress);
      }
    }
    updateDeliveryHomeLabel();
    renderCheckoutSummary();
  }
}

// ========== RECORDAR MÉTODO Y DIRECCIÓN ENTRE PEDIDOS ==========
function getCheckoutStep2PrefKey() {
  if (!currentUser) return null;
  const userId = currentUser.id || currentUser.email;
  return 'checkoutStep2Pref_' + userId;
}

function saveCheckoutStep2Pref() {
  const key = getCheckoutStep2PrefKey();
  if (!key || !checkoutDeliveryMethod) return;
  const pref = {
    method: checkoutDeliveryMethod,
    addressId: checkoutDeliveryMethod === 'home' && selectedCheckoutAddrData ? selectedCheckoutAddrData.id : null,
    name: currentUser.name || '',
    email: currentUser.email || '',
    savedAt: Date.now()
  };
  localStorage.setItem(key, JSON.stringify(pref));
}

function restoreCheckoutStep2() {
  const key = getCheckoutStep2PrefKey();
  if (!key) return false;
  let pref = null;
  try {
    pref = JSON.parse(localStorage.getItem(key) || 'null');
  } catch (e) {
    pref = null;
  }
  if (!pref || !pref.method) return false;

  // Solo si los datos del usuario son los mismos con el que se hizo el pedido
  const sameName = (pref.name || '') === (currentUser.name || '');
  const sameEmail = (pref.email || '') === (currentUser.email || '');
  if (!sameName || !sameEmail) return false;

  if (pref.method === 'store') {
    selectDeliveryMethod('store', false);
    return true;
  }

  // Domicilio: recuperar la dirección usada si sigue guardada
  const userId = currentUser.id || currentUser.email;
  const addresses = JSON.parse(localStorage.getItem('userAddresses_' + userId) || '[]');
  const exists = pref.addressId && addresses.some(a => a.id === pref.addressId);
  if (exists) {
    selectDeliveryMethod('home', false);
    selectCheckoutAddress(pref.addressId);
    return true;
  }

  // La dirección recordada ya no existe: conservar la última guardada si hay
  if (addresses.length > 0) {
    selectDeliveryMethod('home', false);
    selectCheckoutAddress(addresses[addresses.length - 1].id);
    return true;
  }

  // Domicilio sin dirección guardada: dejarlo elegido pero sin dirección
  selectDeliveryMethod('home', false);
  const empty = document.getElementById('checkoutAddressEmpty');
  if (empty) empty.style.display = 'block';
  return true;
}

function populateCheckoutUserData() {
  const nameEl = document.getElementById('checkoutUserName');
  const emailEl = document.getElementById('checkoutUserEmail');
  const phoneEl = document.getElementById('checkoutUserPhone');
  if (currentUser) {
    if (nameEl) nameEl.textContent = currentUser.name || '-';
    if (emailEl) emailEl.textContent = currentUser.email || '-';
    if (phoneEl) phoneEl.textContent = currentUser.phone || 'No especificado';
  } else {
    if (nameEl) nameEl.textContent = '-';
    if (emailEl) emailEl.textContent = '-';
    if (phoneEl) phoneEl.textContent = 'No especificado';
  }
}

function toggleCheckoutEdit() {
  const data = document.getElementById('checkoutUserData');
  const form = document.getElementById('checkoutEditForm');
  const changeBtn = document.getElementById('checkoutAddressChangeBtn');
  if (form.style.display === 'none') {
    if (currentUser) {
      document.getElementById('checkoutEditName').value = currentUser.name || '';
      document.getElementById('checkoutEditEmail').value = currentUser.email || '';
      document.getElementById('checkoutEditPhone').value = currentUser.phone || '';
    } else {
      document.getElementById('checkoutEditName').value = '';
      document.getElementById('checkoutEditEmail').value = '';
      document.getElementById('checkoutEditPhone').value = '';
    }
    data.style.display = 'none';
    form.style.display = 'block';
    if (changeBtn) changeBtn.style.display = 'none';
  } else {
    data.style.display = 'block';
    form.style.display = 'none';
    if (changeBtn) changeBtn.style.display = selectedCheckoutAddrData ? 'inline-flex' : 'none';
  }
}

async function saveCheckoutUserData() {
  const name = document.getElementById('checkoutEditName').value;
  const email = document.getElementById('checkoutEditEmail').value;
  const phone = document.getElementById('checkoutEditPhone').value;
  if (!name || !email) {
    alert('Nombre y email son requeridos');
    return;
  }

  const newEmail = email.trim().toLowerCase();
  const prevId = currentUser && currentUser.id ? currentUser.id : null;
  const prevEmail = currentUser && currentUser.email ? currentUser.email.trim().toLowerCase() : '';
  const oldKey = currentUser ? (currentUser.id || currentUser.email || 'guest') : 'guest';

  // ¿El email corresponde a un usuario registrado? (define a quién pertenecen
  // la dirección y los datos del pedido)
  let match = null;
  const users = await apiGet('/users');
  if (Array.isArray(users)) {
    match = users.find(u => (u.email || '').trim().toLowerCase() === newEmail) || null;
  }

  currentUser = { ...(currentUser || {}), name, email, phone };

  if (match) {
    // Usuario existente (registrado o "Sin registro")
    currentUser.id = match.id;
    currentUser.first_name = match.first_name;
    currentUser.last_name = match.last_name;
    currentUser.registration_status = match.registration_status || 'Activo';
  } else {
    // Email sin usuario en el sistema: se registra en el panel admin > Usuarios
    // con el estado "Sin registro"
    const parts = name.trim().split(/\s+/);
    const saved = await apiPost('/users/guest', {
      first_name: parts[0] || name.trim(),
      last_name: parts.slice(1).join(' ') || '-',
      email: newEmail,
      phone: phone || ''
    });
    if (saved && !saved.error && saved.id) {
      currentUser.id = saved.id;
      currentUser.registration_status = saved.registration_status || 'Sin registro';
    } else if (Array.isArray(users) && currentUser.id && newEmail !== prevEmail) {
      // Sin conexión al servidor: no asociar los datos al usuario anterior
      delete currentUser.id;
    }
  }

  const newId = currentUser.id || null;
  const identityChanged = (prevId || null) !== newId;

  const newKey = currentUser.id || currentUser.email || 'guest';

  // Mismo email pero antes sin id: conservar las direcciones ya cargadas con ese email
  if (identityChanged && !prevId && prevEmail && prevEmail === newEmail && oldKey !== newKey) {
    try {
      const prevAddresses = JSON.parse(localStorage.getItem('userAddresses_' + oldKey) || '[]');
      if (prevAddresses.length) {
        const current = JSON.parse(localStorage.getItem('userAddresses_' + newKey) || '[]');
        prevAddresses.forEach((a, i) => {
          const exists = current.some(x => x.id === a.id || (x.address === a.address && x.locality === a.locality));
          if (!exists) current.push({ ...a, id: a.id || (Date.now() + i) });
        });
        localStorage.setItem('userAddresses_' + newKey, JSON.stringify(current));
      }
    } catch (e) {}
  }

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  populateCheckoutUserData();
  document.getElementById('checkoutUserData').style.display = 'block';
  document.getElementById('checkoutEditForm').style.display = 'none';

  if (identityChanged) {
    // Se cambió de usuario: quitar la dirección visible del usuario anterior,
    // restaurar la preferencia/dirección del nuevo usuario y sincronizar
    clearCheckoutAddressSelection();
    restoreCheckoutStep2();
    reconcileUserAddresses();
    loadUserAddresses();
  }

  // El botón "Cambiar" solo se muestra si hay una dirección realmente seleccionada
  const changeBtn = document.getElementById('checkoutAddressChangeBtn');
  if (changeBtn) changeBtn.style.display = selectedCheckoutAddrData ? 'inline-flex' : 'none';
}

function showCheckoutAddressForm(keepCurrentAddress = false) {
  // Siempre en modo "nueva dirección": nunca heredar el modo edición
  const addressModal = document.getElementById('addressModal');
  delete addressModal.dataset.editId;
  // Formulario en blanco para agregar otra dirección
  ['checkoutAddress', 'checkoutAddressInstructions', 'checkoutLocality', 'checkoutNeighborhood', 'checkoutCity', 'checkoutZip']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.querySelectorAll('#addressModal .address-type-btn').forEach(b => b.classList.remove('active'));
  const firstTypeBtn = document.querySelector('#addressModal .address-type-btn');
  if (firstTypeBtn) firstTypeBtn.classList.add('active');
  selectedAddressType = 'Casa';

  if (!keepCurrentAddress) {
    document.getElementById('checkoutAddressEmpty').style.display = 'none';
    document.getElementById('checkoutAddressSaved').style.display = 'none';
  }
  addressModal.style.display = 'flex';
}

function showCheckoutAddressList() {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  const addresses = JSON.parse(localStorage.getItem(key) || '[]');
  const container = document.getElementById('checkoutSavedAddressesList');
  const listDiv = document.getElementById('checkoutAddressSavedList');

  document.getElementById('checkoutAddressEmpty').style.display = 'none';
  document.getElementById('checkoutAddressSaved').style.display = 'none';

  if (addresses.length === 0) {
    document.getElementById('checkoutAddressEmpty').style.display = 'block';
    return;
  }

  container.innerHTML = addresses.map(addr => {
    const icon = addr.type === 'Casa' ? 'fa-home' : addr.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
    const cityParts = [];
    if (addr.neighborhood) cityParts.push(addr.neighborhood);
    if (addr.city) cityParts.push(addr.city);
    if (addr.zip) cityParts.push('CP ' + addr.zip);
    return `
      <div class="checkout-saved-address-item" onclick="selectCheckoutAddress(${addr.id})">
        <div class="checkout-saved-address-left">
          <span class="checkout-address-badge"><i class="fas ${icon}"></i> ${addr.type}</span>
          <p class="checkout-address-main">${addr.address}, ${addr.locality}</p>
          ${addr.instructions ? '<p class="checkout-address-extra">' + addr.instructions + '</p>' : ''}
          ${cityParts.length ? '<p class="checkout-address-city">' + cityParts.join(', ') + '</p>' : ''}
        </div>
        <i class="fas fa-chevron-right checkout-saved-address-arrow"></i>
      </div>
    `;
  }).join('');

  listDiv.style.display = 'block';
}

function showCheckoutAddressModal() {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  const addresses = JSON.parse(localStorage.getItem(key) || '[]');
  const container = document.getElementById('addressSelectList');

  if (addresses.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#999;padding:20px">No tienes direcciones guardadas.</p>';
  } else {
    container.innerHTML = addresses.map(addr => {
      const icon = addr.type === 'Casa' ? 'fa-home' : addr.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
      const cityParts = [];
      if (addr.neighborhood) cityParts.push(addr.neighborhood);
      if (addr.city) cityParts.push(addr.city);
      if (addr.zip) cityParts.push('CP ' + addr.zip);
      return `
        <div class="checkout-saved-address-item">
          <div class="checkout-saved-address-left" onclick="selectCheckoutAddress(${addr.id}); document.getElementById('addressSelectModal').style.display='none'" style="cursor:pointer;flex:1">
            <span class="checkout-address-badge"><i class="fas ${icon}"></i> ${addr.type}</span>
            <p class="checkout-address-main">${addr.address}, ${addr.locality}</p>
            ${addr.instructions ? '<p class="checkout-address-extra">' + addr.instructions + '</p>' : ''}
            ${cityParts.length ? '<p class="checkout-address-city">' + cityParts.join(', ') + '</p>' : ''}
          </div>
          <button class="checkout-address-edit-btn" onclick="editCheckoutAddressFromModal(${addr.id})" title="Editar dirección"><i class="fas fa-pen"></i></button>
        </div>
      `;
    }).join('');
  }

  document.getElementById('addressSelectModal').style.display = 'flex';
}

function editCheckoutAddressFromModal(id) {
  document.getElementById('addressSelectModal').style.display = 'none';
  editUserAddress(id);
}

function selectCheckoutAddress(id) {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  const addresses = JSON.parse(localStorage.getItem(key) || '[]');
  const addr = addresses.find(a => a.id === id);
  if (!addr) return;

  selectedCheckoutAddrData = addr;

  const icon = addr.type === 'Casa' ? 'fa-home' : addr.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
  document.getElementById('checkoutAddressTypeBadge').innerHTML = '<i class="fas ' + icon + '"></i> ' + addr.type;
  document.getElementById('checkoutAddressText').textContent = addr.address + ', ' + addr.locality;
  const instrEl = document.getElementById('checkoutAddressInstructionsText');
  if (addr.instructions) {
    instrEl.textContent = addr.instructions;
    instrEl.style.display = 'block';
  } else {
    instrEl.style.display = 'none';
  }
  const cityParts = [];
  if (addr.neighborhood) cityParts.push(addr.neighborhood);
  if (addr.city) cityParts.push(addr.city);
  if (addr.zip) cityParts.push('CP ' + addr.zip);
  document.getElementById('checkoutAddressCityText').textContent = cityParts.join(', ');

  document.getElementById('checkoutAddressSaved').dataset.hasAddress = 'true';
  document.getElementById('checkoutAddressSaved').style.display = 'block';
  document.getElementById('checkoutAddressEmpty').style.display = 'none';
  document.getElementById('checkoutAddressChangeBtn').style.display = 'inline-flex';
  updateDeliveryHomeLabel();
  // Que la dirección elegida quede como la del próximo pedido
  saveCheckoutStep2Pref();
}

function cancelCheckoutAddress() {
  const modal = document.getElementById('addressModal');
  delete modal.dataset.editId;
  modal.style.display = 'none';
  const saved = document.getElementById('checkoutAddressSaved');
  const empty = document.getElementById('checkoutAddressEmpty');
  if (saved && saved.dataset.hasAddress === 'true') {
    saved.style.display = 'block';
  } else {
    empty.style.display = 'block';
  }
  // Clear form
  document.getElementById('checkoutAddress').value = '';
  document.getElementById('checkoutAddressInstructions').value = '';
  document.getElementById('checkoutLocality').value = '';
  document.getElementById('checkoutNeighborhood').value = '';
  document.getElementById('checkoutCity').value = '';
  document.getElementById('checkoutZip').value = '';
  // Reset type selector
  document.querySelectorAll('.address-type-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.address-type-btn').classList.add('active');
  selectedAddressType = 'Casa';
}

let selectedAddressType = 'Casa';

function selectAddressType(btn, type) {
  document.querySelectorAll('.address-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedAddressType = type;
}

function saveCheckoutAddress() {
  const address = document.getElementById('checkoutAddress').value;
  const instructions = document.getElementById('checkoutAddressInstructions').value;
  const locality = document.getElementById('checkoutLocality').value;
  const neighborhood = document.getElementById('checkoutNeighborhood').value;
  const city = document.getElementById('checkoutCity').value;
  const zip = document.getElementById('checkoutZip').value;

  if (!address || !locality) {
    alert('Dirección y localidad son requeridas');
    return;
  }

  const modal = document.getElementById('addressModal');
  const editId = modal.dataset.editId;

  const userId = currentUser ? currentUser.id || currentUser.email : 'guest';
  const key = 'userAddresses_' + userId;
  let addresses = JSON.parse(localStorage.getItem(key) || '[]');

  if (editId) {
    // Edit existing address
    const idx = addresses.findIndex(a => a.id === parseInt(editId));
    if (idx !== -1) {
      addresses[idx].type = selectedAddressType;
      addresses[idx].address = address;
      addresses[idx].instructions = instructions;
      addresses[idx].locality = locality;
      addresses[idx].neighborhood = neighborhood;
      addresses[idx].city = city;
      addresses[idx].zip = zip;
    }
    delete modal.dataset.editId;
  } else {
    // New address
    const addrData = {
      id: Date.now(),
      type: selectedAddressType,
      address: address,
      instructions: instructions,
      locality: locality,
      neighborhood: neighborhood,
      city: city,
      zip: zip
    };
    addresses.push(addrData);
  }

  localStorage.setItem(key, JSON.stringify(addresses));

  // Show saved address in checkout
  const addr = editId ? addresses.find(a => a.id === parseInt(editId)) : addresses[addresses.length - 1];
  selectedCheckoutAddrData = addr;
  const icon = addr.type === 'Casa' ? 'fa-home' : addr.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
  document.getElementById('checkoutAddressTypeBadge').innerHTML = '<i class="fas ' + icon + '"></i> ' + addr.type;
  document.getElementById('checkoutAddressText').textContent = addr.address + ', ' + addr.locality;
  const instrEl = document.getElementById('checkoutAddressInstructionsText');
  if (addr.instructions) {
    instrEl.textContent = addr.instructions;
    instrEl.style.display = 'block';
  } else {
    instrEl.style.display = 'none';
  }
  const cityParts = [];
  if (addr.neighborhood) cityParts.push(addr.neighborhood);
  if (addr.city) cityParts.push(addr.city);
  if (addr.zip) cityParts.push('CP ' + addr.zip);
  document.getElementById('checkoutAddressCityText').textContent = cityParts.join(', ');
  document.getElementById('checkoutAddressSaved').dataset.hasAddress = 'true';
  document.getElementById('addressModal').style.display = 'none';
  document.getElementById('checkoutAddressSaved').style.display = 'block';
  document.getElementById('checkoutAddressEmpty').style.display = 'none';
  document.getElementById('checkoutAddressChangeBtn').style.display = 'inline-flex';

  // Clear form
  document.getElementById('checkoutAddress').value = '';
  document.getElementById('checkoutAddressInstructions').value = '';
  document.getElementById('checkoutLocality').value = '';
  document.getElementById('checkoutNeighborhood').value = '';
  document.getElementById('checkoutCity').value = '';
  document.getElementById('checkoutZip').value = '';
  // Reset type selector
  document.querySelectorAll('.address-type-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.address-type-btn').classList.add('active');
  selectedAddressType = 'Casa';

  // Refresh user panel addresses
  loadUserAddresses();
  updateDeliveryHomeLabel();
  renderCheckoutSummary();
  // Conservar la dirección recién agregada como la activa del paso 2
  // (si no, al reabrir el checkout se restauraría la dirección anterior)
  saveCheckoutStep2Pref();
  // Conservar la dirección en el servidor (panel admin > Usuarios)
  syncUserAddresses();
}

function loadUserAddresses() {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  const addresses = JSON.parse(localStorage.getItem(key) || '[]');
  const container = document.getElementById('userAddressesList');
  if (!container) return;

  if (addresses.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-map-marker-alt"></i><p>No guardaste direcciones aún.</p></div>';
    return;
  }

  container.innerHTML = addresses.map(addr => {
    const icon = addr.type === 'Casa' ? 'fa-home' : addr.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
    const cityParts = [];
    if (addr.neighborhood) cityParts.push(addr.neighborhood);
    if (addr.city) cityParts.push(addr.city);
    if (addr.zip) cityParts.push('CP ' + addr.zip);
    return `
      <div class="user-address-card">
        <div class="user-address-card-content">
          <span class="user-address-badge"><i class="fas ${icon}"></i> ${addr.type}</span>
          <p class="user-address-main">${addr.address}, ${addr.locality}</p>
          ${addr.instructions ? '<p class="user-address-extra">' + addr.instructions + '</p>' : ''}
          ${cityParts.length ? '<p class="user-address-city">' + cityParts.join(', ') + '</p>' : ''}
        </div>
        <div class="user-address-actions">
          <button class="user-address-edit-btn" onclick="editUserAddress(${addr.id})" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="user-address-delete-btn" onclick="deleteUserAddress(${addr.id})" title="Eliminar"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `;
  }).join('');
}

function editUserAddress(id) {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  const addresses = JSON.parse(localStorage.getItem(key) || '[]');
  const addr = addresses.find(a => a.id === id);
  if (!addr) return;

  document.getElementById('checkoutAddress').value = addr.address || '';
  document.getElementById('checkoutAddressInstructions').value = addr.instructions || '';
  document.getElementById('checkoutLocality').value = addr.locality || '';
  document.getElementById('checkoutNeighborhood').value = addr.neighborhood || '';
  document.getElementById('checkoutCity').value = addr.city || '';
  document.getElementById('checkoutZip').value = addr.zip || '';

  const typeBtns = document.querySelectorAll('#addressModal .address-type-btn');
  typeBtns.forEach(b => b.classList.remove('active'));
  typeBtns.forEach(b => {
    if (b.textContent.trim().includes(addr.type)) b.classList.add('active');
  });
  selectedAddressType = addr.type || 'Casa';

  document.getElementById('addressModal').dataset.editId = id;
  document.getElementById('addressModal').style.display = 'flex';
}

function deleteUserAddress(id) {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;
  const key = 'userAddresses_' + userId;
  let addresses = JSON.parse(localStorage.getItem(key) || '[]');
  addresses = addresses.filter(a => a.id !== id);
  localStorage.setItem(key, JSON.stringify(addresses));
  loadUserAddresses();
  // Si la dirección eliminada era la seleccionada en el checkout, limpiarla
  if (selectedCheckoutAddrData && selectedCheckoutAddrData.id === id) {
    selectedCheckoutAddrData = null;
    const saved = document.getElementById('checkoutAddressSaved');
    if (saved) {
      saved.style.display = 'none';
      delete saved.dataset.hasAddress;
    }
    const empty = document.getElementById('checkoutAddressEmpty');
    if (empty && checkoutDeliveryMethod === 'home') empty.style.display = 'block';
    updateDeliveryHomeLabel();
  }
  syncUserAddresses();
}

// ========== DIRECCIONES EN EL SERVIDOR (PANEL ADMIN > USUARIOS) ==========
function getLocalUserAddresses() {
  if (!currentUser) return [];
  const userId = currentUser.id || currentUser.email;
  try {
    return JSON.parse(localStorage.getItem('userAddresses_' + userId) || '[]');
  } catch (e) {
    return [];
  }
}

// Envía la lista de direcciones del usuario al servidor para el panel admin
async function syncUserAddresses() {
  if (!currentUser || !currentUser.id) return;
  try {
    const addresses = getLocalUserAddresses();
    await apiPost('/users/' + currentUser.id + '/addresses/sync', { addresses });
  } catch (e) {
    console.warn('No se pudieron sincronizar las direcciones:', e);
  }
}

// Trae las direcciones guardadas en el servidor (p. ej. hechas en otro
// dispositivo/navegador), las conserva en este navegador y viceversa
async function reconcileUserAddresses() {
  if (!currentUser || !currentUser.id) return;
  try {
    const serverAddrs = await apiGet('/users/' + currentUser.id + '/addresses');
    if (!Array.isArray(serverAddrs) || serverAddrs.length === 0) {
      return syncUserAddresses();
    }
    const userId = currentUser.id || currentUser.email;
    const key = 'userAddresses_' + userId;
    const local = JSON.parse(localStorage.getItem(key) || '[]');
    let changed = false;
    serverAddrs.forEach((a, i) => {
      const exists = local.some(x =>
        (a.local_id && x.id === a.local_id) ||
        (x.address === a.address && x.locality === a.locality)
      );
      if (!exists && a.address) {
        local.push({
          id: a.local_id || (Date.now() + i),
          type: a.type || 'Casa',
          address: a.address,
          instructions: a.instructions || '',
          locality: a.locality || '',
          neighborhood: a.neighborhood || '',
          city: a.city || '',
          zip: a.zip || ''
        });
        changed = true;
      }
    });
    if (changed) {
      localStorage.setItem(key, JSON.stringify(local));
      loadUserAddresses();
    }
    return syncUserAddresses();
  } catch (e) {
    console.warn('No se pudieron reconciliar las direcciones:', e);
  }
}

function togglePaymentForm(method) {
  const transferInfo = document.getElementById('checkoutTransferInfo');
  const cashInfo = document.getElementById('checkoutCashInfo');
  if (transferInfo) {
    transferInfo.style.display = method === 'transfer' ? 'block' : 'none';
  }
  if (cashInfo) {
    cashInfo.style.display = method === 'cash' ? 'flex' : 'none';
  }
}

function copyTransferClabe() {
  const clabeEl = document.getElementById('transferClabe');
  const btn = document.querySelector('.copy-clabe-btn');
  if (!clabeEl) return;
  const clabe = clabeEl.textContent.trim();
  const done = () => {
    if (!btn) return;
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = original;
      btn.classList.remove('copied');
    }, 2000);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(clabe).then(done).catch(() => {
      fallbackCopyText(clabe);
      done();
    });
  } else {
    fallbackCopyText(clabe);
    done();
  }
}

function fallbackCopyText(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (e) {
    console.warn('No se pudo copiar al portapapeles:', e);
  }
  document.body.removeChild(ta);
}

// ========= TARIFAS DE ENVÍO POR LOCALIDAD (entrega a domicilio) =========
// Texcala / San Antonio Texcala → $20.00
// Las Ventas → $30.00
// Zapotitlán / Zapotitlan Salinas → $40.00
// Tehuacán / Tehuacan → $40.00
function getShippingRateForLocality(value) {
  // Normaliza: minúsculas, sin acentos, espacios colapsados
  const norm = (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!norm) return null;
  if (norm.includes('texcala')) return 20;      // cubre "Texcala" y "San Antonio Texcala"
  if (norm.includes('ventas')) return 30;       // cubre "Las Ventas"
  if (norm.includes('zapotitlan')) return 40;   // cubre "Zapotitlán" y "Zapotitlan Salinas"
  if (norm.includes('tehuacan')) return 40;     // cubre "Tehuacán" y "Tehuacan"
  return null; // localidad sin tarifa definida
}

// Calcula envío y total según método de entrega, dirección seleccionada y subtotal.
// Regla: envío GRATIS con subtotal >= $350
function computeCheckoutTotals() {
  const subtotal = getCartTotal();
  let shipping = 0; // store pickup o subtotal gratuito
  let shippingUnknown = false;

  if (checkoutDeliveryMethod !== 'store' && subtotal < 350) {
    const rate = getShippingRateForLocality(selectedCheckoutAddrData ? selectedCheckoutAddrData.locality : '');
    if (rate === null) {
      shippingUnknown = true;
      shipping = 0;
    } else {
      shipping = rate;
    }
  }

  return {
    subtotal,
    shipping,
    shippingUnknown,
    total: subtotal + shipping
  };
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItems');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const shippingEl = document.getElementById('checkoutShipping');
  const totalEl = document.getElementById('checkoutTotal');
  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${item.name}" class="checkout-item-img">
      <div class="checkout-item-details">
        <span class="checkout-item-name">${item.name}</span>
        <div class="checkout-item-bottom">
          <span class="checkout-item-unit-price">$${item.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
          <div class="checkout-item-qty">
            <button onclick="event.stopPropagation(); updateCheckoutQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="event.stopPropagation(); updateCheckoutQty(${item.id}, 1)">+</button>
          </div>
          <button class="checkout-item-remove" onclick="event.stopPropagation(); removeFromCart(${item.id}); renderCheckoutSummary()"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <span class="checkout-item-total">$${(item.price * item.qty).toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
    </div>
  `).join('');

  const { subtotal, shipping, shippingUnknown } = computeCheckoutTotals();
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString('es-AR', {minimumFractionDigits: 2})}`;
  if (shippingEl) {
    if (checkoutDeliveryMethod !== 'store' && subtotal < 350) {
      shippingEl.textContent = shippingUnknown ? '—' : `$${shipping.toLocaleString('es-AR', {minimumFractionDigits: 2})}`;
    } else {
      shippingEl.textContent = 'GRATIS';
    }
  }
  if (totalEl) totalEl.textContent = `$${(subtotal + shipping).toLocaleString('es-AR', {minimumFractionDigits: 2})}`;
}

let checkoutFromCart = false;

function openCheckout(openCart = true) {
  if (cart.length === 0) {
    if (openCart) toggleCart();
    return;
  }
  checkoutFromCart = true;
  showCheckout();
  if (openCart) toggleCart();
}

function updateCheckoutQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  }
  updateCartUI();
  renderCheckoutSummary();
}

async function submitOrder(e) {
  e.preventDefault();

  const payment = document.querySelector('input[name="paymentMethod"]:checked');
  const address = document.getElementById('checkoutAddressText');
  const userName = document.getElementById('checkoutUserName');
  const userEmail = document.getElementById('checkoutUserEmail');
  const userPhone = document.getElementById('checkoutUserPhone');

  if (!currentUser) {
    alert('Iniciá sesión para continuar');
    return;
  }

  if (!checkoutDeliveryMethod) {
    alert('Seleccioná cómo querés recibir tu pedido');
    return;
  }

  const isStorePickup = checkoutDeliveryMethod === 'store';

  if (!isStorePickup && (!address || address.textContent === '-')) {
    alert('Agregá una dirección de entrega');
    return;
  }

  // Get full address data from selectedCheckoutAddrData
  const savedAddr = selectedCheckoutAddrData || {};

  const orderData = {
    customer_name: userName ? userName.textContent : currentUser.name,
    email: userEmail ? userEmail.textContent : currentUser.email,
    phone: userPhone && userPhone.textContent !== 'No especificado' ? userPhone.textContent : '',
    delivery_method: isStorePickup ? 'store_pickup' : 'home_delivery',
    address: isStorePickup
      ? 'Recoger en tienda'
      : address.textContent + (document.getElementById('checkoutAddressCityText').textContent ? ', ' + document.getElementById('checkoutAddressCityText').textContent : ''),
    address_type: isStorePickup ? 'Tienda' : (savedAddr.type || 'Casa'),
    address_street: savedAddr.address || '',
    address_locality: savedAddr.locality || '',
    address_instructions: savedAddr.instructions || '',
    address_neighborhood: savedAddr.neighborhood || '',
    address_city: savedAddr.city || '',
    address_zip: savedAddr.zip || '',
    city: '',
    zip_code: '',
    payment_method: payment ? payment.value : 'transfer',
    items: cart.map(item => ({ id: item.id, name: item.name, price: item.price, qty: item.qty, image: item.image || '' })),
    total: computeCheckoutTotals().total
  };

  // Botón verde al presionar "Confirmar pedido", mientras se envía
  const submitBtn = e.target && e.target.closest ? e.target.closest('.checkout-submit-btn') : null;
  if (submitBtn) {
    submitBtn.classList.add('is-confirming');
    submitBtn.disabled = true;
  }

  const result = await apiPost('/orders', orderData);

  if (result && !result.error) {
    cart = [];
    updateCartUI();
    renderCartPanel();
    const userId = currentUser.id || currentUser.email;
    const key = 'userOrders_' + userId;
    const userOrders = JSON.parse(localStorage.getItem(key) || '[]');
    userOrders.unshift(result);
    localStorage.setItem(key, JSON.stringify(userOrders));
    saveCheckoutStep2Pref();
    alert('¡Pedido realizado con éxito! ID: ' + result.id);
    showView('home');
  } else {
    alert('Error al realizar el pedido. Intentalo de nuevo.');
  }

  if (submitBtn) {
    submitBtn.classList.remove('is-confirming');
    submitBtn.disabled = false;
  }
}

// ========== CAROUSEL ==========
function renderCategoriesCarousel() {
  const container = document.getElementById('categoriesContainer');
  if (!container) return;

  if (categories.length <= 1) {
    container.innerHTML = '<p style="padding:20px;color:#999;text-align:center;width:100%">No hay categorías</p>';
    return;
  }

  const fallbackImages = {
    'Blusas': 'https://images.unsplash.com/photo-1434389677669-e08b4cda3a23?w=135&h=135&fit=crop',
    'Faldas': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=135&h=135&fit=crop',
    'Chaquetas': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=135&h=135&fit=crop',
    'Camisetas': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=135&h=135&fit=crop',
    'Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=135&h=135&fit=crop',
    'Vestidos': 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=135&h=135&fit=crop',
    'Accesorios': 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=135&h=135&fit=crop',
    'Zapatos': 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=135&h=135&fit=crop',
  };

  container.innerHTML = categories.filter(c => c !== 'Todas').map(cat => {
    const catData = allCategoriesData.find(c => c.name === cat);
    const img = (catData && catData.image) ? catData.image : (fallbackImages[cat] || 'https://placehold.co/135x135?text=' + encodeURIComponent(cat));
    return `
      <div class="category-card" onclick="navigateToCategory('${cat}')">
        <div class="category-img-wrapper">
          <img src="${img}" alt="${cat}">
          <span class="category-name">${cat}</span>
        </div>
      </div>
    `;
  }).join('');
}

let allCategoriesData = [];

function initCarousel() {
  const container = document.getElementById('categoriesContainer');
  const prevBtn = document.getElementById('catPrev');
  const nextBtn = document.getElementById('catNext');
  if (!container || !prevBtn || !nextBtn) return;

  const scrollAmount = 170;

  prevBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  // Arrastrar las categorías con el puntero del ratón
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    moved = false;
    startX = e.pageX;
    startScrollLeft = container.scrollLeft;
    container.classList.add('dragging');
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 3) moved = true;
    container.scrollLeft = startScrollLeft - dx;
  });

  const stopDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    container.classList.remove('dragging');
  };

  document.addEventListener('mouseup', stopDrag);
  container.addEventListener('mouseleave', stopDrag);

  // Evitar abrir una categoría si se estaba arrastrando
  container.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  }, true);
}

// Carrusel "También te puede gustar" (productos de la misma categoría)
let relatedDragCleanup = null;

function initRelatedCarousel() {
  const grid = document.getElementById('relatedGrid');
  // Flechas laterales (escritorio) y flechas junto al título (móvil)
  const prevBtns = document.querySelectorAll('.detail-related .related-prev');
  const nextBtns = document.querySelectorAll('.detail-related .related-next');
  if (!grid || !prevBtns.length || !nextBtns.length) return;

  // Limpiar listeners de la visita anterior al detalle (document es global)
  if (typeof relatedDragCleanup === 'function') relatedDragCleanup();

  const scrollAmount = () => Math.max(grid.clientWidth * 0.8, 200);

  const updateButtons = () => {
    const canScroll = grid.scrollWidth > grid.clientWidth + 5;
    prevBtns.forEach((btn) => { btn.style.display = canScroll ? '' : 'none'; });
    nextBtns.forEach((btn) => { btn.style.display = canScroll ? '' : 'none'; });
  };
  updateButtons();

  prevBtns.forEach((btn) => btn.addEventListener('click', () => grid.scrollBy({ left: -scrollAmount(), behavior: 'smooth' })));
  nextBtns.forEach((btn) => btn.addEventListener('click', () => grid.scrollBy({ left: scrollAmount(), behavior: 'smooth' })));

  // Arrastrar las tarjetas con el puntero del ratón
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  const onMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 3) moved = true;
    grid.scrollLeft = startScrollLeft - dx;
  };

  const stopDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    grid.classList.remove('dragging');
  };

  const onDown = (e) => {
    isDragging = true;
    moved = false;
    startX = e.pageX;
    startScrollLeft = grid.scrollLeft;
    grid.classList.add('dragging');
  };

  const onClickCapture = (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  };

  grid.addEventListener('mousedown', onDown);
  grid.addEventListener('mouseleave', stopDrag);
  grid.addEventListener('click', onClickCapture, true);
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', stopDrag);

  relatedDragCleanup = () => {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', stopDrag);
  };
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// ========== MOBILE SEARCH ==========
function toggleMobileSearch() {
  const bar = document.getElementById('mobileSearchBar');
  if (!bar) return;
  const isActive = bar.classList.toggle('active');
  const icon = document.querySelector('.search-mobile-btn i');
  if (icon) {
    icon.classList.toggle('fa-search', !isActive);
    icon.classList.toggle('fa-times', isActive);
  }
  const btn = document.querySelector('.search-mobile-btn');
  if (btn) btn.title = isActive ? 'Cerrar búsqueda' : 'Buscar';
  if (isActive) {
    const input = bar.querySelector('.mobile-search-input');
    if (input) setTimeout(() => input.focus(), 100);
  }
}

// ========== BOTTOM NAV ==========
function toggleMobileMenuFromBottom() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('open');
}

// ========== CATEGORIES ACCORDION ==========
function toggleCategoriesAccordion() {
  const accordion = document.getElementById('categoriesAccordion');
  if (!accordion) return;

  const isOpen = accordion.classList.contains('open');
  if (isOpen) {
    accordion.classList.remove('open');
  } else {
    renderCategoriesAccordion();
    accordion.classList.add('open');
  }
}

function renderCategoriesAccordion() {
  const list = document.getElementById('categoriesAccordionList');
  if (!list) return;

  list.innerHTML = categories.map(cat => `
    <div class="categories-accordion-item ${cat === activeCategory ? 'active' : ''}" onclick="navigateToCategory('${cat}')">
      ${cat}
    </div>
  `).join('');
}

function selectCategoryFromAccordion(category) {
  activeCategory = category;
  renderProducts(category);
  closeCategoriesAccordion();
  
  const catalogSection = document.getElementById('catalogo');
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function openWhatsApp() {
  window.open('https://wa.me/522381621027', '_blank');
}

function askAboutProduct(id) {
  let product = null;
  if (typeof currentDetailProduct !== 'undefined' && currentDetailProduct && (!id || currentDetailProduct.id == id)) {
    product = currentDetailProduct;
  }
  if (!product && typeof products !== 'undefined') {
    product = products.find(p => p.id == id);
  }
  const name = product ? product.name : '';
  const text = encodeURIComponent('Hola, quiero pedir información sobre este producto: ' + name + ' - ' + window.location.href);
  window.open('https://wa.me/522381621027?text=' + text, '_blank');
}

function toggleLoginFromBottom() {
  const items = document.querySelectorAll('.bottom-nav-item');
  items.forEach(item => item.classList.remove('active'));
  
  const loginItem = document.querySelector('.bottom-nav-item[onclick="toggleLoginFromBottom()"]');
  if (loginItem) loginItem.classList.add('active');
  
  toggleLoginPanel();
}

let currentUser = null;

function toggleLoginPanel() {
  if (window.location.pathname !== '/micuenta') {
    history.pushState({}, '', '/micuenta');
  }
  if (currentUser) {
    showView('userPanel');
  } else {
    showView('login');
  }
}

function showLoginView() {
  document.getElementById('loginCard').style.display = 'block';
  document.getElementById('registerCard').style.display = 'none';
}

function showRegisterView() {
  document.getElementById('loginCard').style.display = 'none';
  document.getElementById('registerCard').style.display = 'block';
}

// Muestra/oculta la contraseña en los campos de "Crear cuenta" (icono 👁)
function togglePasswordField(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const willShow = input.type === 'password';
  input.type = willShow ? 'text' : 'password';
  if (btn) {
    btn.innerHTML = willShow
      ? '<i class="fas fa-eye-slash"></i>'
      : '<i class="fas fa-eye"></i>';
    btn.title = willShow ? 'Ocultar contraseña' : 'Mostrar contraseña';
  }
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    alert('Por favor completa todos los campos');
    return;
  }

  const result = await apiPost('/users/login', { email, password });
  
  if (result && result.error) {
    alert(result.error);
    return;
  }

  currentUser = {
    id: result.id,
    name: result.first_name + ' ' + result.last_name,
    first_name: result.first_name,
    last_name: result.last_name,
    email: result.email,
    phone: result.phone,
    registration_status: result.registration_status || 'Activo'
  };

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  reconcileUserAddresses();
  showView('userPanel');
}

async function handleRegister() {
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const phone = document.getElementById('registerPhone').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;

  if (!name || !email || !password || !confirmPassword) {
    alert('Por favor completa todos los campos');
    return;
  }

  if (password !== confirmPassword) {
    alert('Las contraseñas no coinciden');
    return;
  }

  const nameParts = name.trim().split(' ');
  const first_name = nameParts[0];
  const last_name = nameParts.slice(1).join(' ') || first_name;

  const result = await apiPost('/users', { first_name, last_name, email, phone, password });
  
  if (result.error) {
    alert('Error: ' + result.error);
    return;
  }

  currentUser = { 
    id: result.id,
    name: result.first_name + ' ' + result.last_name,
    first_name: result.first_name,
    last_name: result.last_name,
    email: result.email,
    phone: result.phone,
    // El registro completo pasa el usuario a estado "Activo"
    registration_status: result.registration_status || 'Activo'
  };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  reconcileUserAddresses();
  alert('Cuenta creada exitosamente');
  showView('userPanel');
  document.getElementById('registerName').value = '';
  document.getElementById('registerEmail').value = '';
  document.getElementById('registerPhone').value = '';
  document.getElementById('registerPassword').value = '';
  document.getElementById('registerConfirmPassword').value = '';
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  wishlist = [];
  localStorage.setItem('wishlist', '[]');
  updateWishlistUI();
  showView('home');
}

function updateUserPanel() {
  if (currentUser) {
    document.getElementById('userPanelName').textContent = currentUser.name;
    document.getElementById('userPanelInitial').textContent = currentUser.name.charAt(0).toUpperCase();
    
    // Leyenda simple de cliente (sin "verificado")
    const badge = document.getElementById('userPanelBadge');
    if (badge) badge.textContent = 'Cliente';

    // Update stat counts
    updateUserPanelStats();

    // Mostrar/ocultar el recuadro naranja de "termine su registro"
    updateGuestRegisterCta();
  }
}

// ¿El usuario actual está registrado (con cuenta y contraseña)?
async function updateGuestRegisterCta() {
  const cta = document.getElementById('userPanelRegisterCta');
  if (!cta) return;
  if (!currentUser || !currentUser.email) {
    cta.style.display = 'none';
    return;
  }

  // Si no se conoce el estado, resolverlo contra el servidor
  if (!currentUser.registration_status) {
    const email = currentUser.email.trim().toLowerCase();
    const users = await apiGet('/users');
    const match = Array.isArray(users)
      ? users.find(u => (u.email || '').trim().toLowerCase() === email)
      : null;
    currentUser.registration_status = match
      ? (match.registration_status || 'Activo')
      : 'Sin registro';
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }

  const isGuest = currentUser.registration_status !== 'Activo';
  cta.style.display = isGuest ? 'block' : 'none';
}

// Recuadro naranja: lleva a "Crear cuenta" con los datos ya precargados
function startGuestRegistration() {
  if (!currentUser) return;
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  };
  // Datos precargados: solo falta ingresar la contraseña
  setVal('registerName', currentUser.name);
  setVal('registerEmail', currentUser.email);
  setVal('registerPhone', currentUser.phone);
  setVal('registerPassword', '');
  setVal('registerConfirmPassword', '');

  showView('login');      // abre la ventana de acceso
  showRegisterView();     // y muestra la pestaña "Crear Cuenta"
  const passEl = document.getElementById('registerPassword');
  if (passEl) passEl.focus();
}

async function updateUserPanelStats() {
  if (!currentUser) return;
  const userId = currentUser.id || currentUser.email;

  // Orders from API
  const allOrders = await apiGet('/orders');
  const orders = (allOrders || []).filter(o => o.email === currentUser.email);
  const ordersEl = document.getElementById('userStatOrders');
  if (ordersEl) ordersEl.textContent = orders.length;

  // Addresses from localStorage
  const addresses = JSON.parse(localStorage.getItem('userAddresses_' + userId) || '[]');
  const addressesEl = document.getElementById('userStatAddresses');
  if (addressesEl) addressesEl.textContent = addresses.length;

  // Wishlist
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const wishlistEl = document.getElementById('userStatWishlist');
  if (wishlistEl) wishlistEl.textContent = wishlist.length;

  // Último pedido
  const lastOrderEl = document.getElementById('userLastOrder');
  if (lastOrderEl) {
    if (orders.length > 0) {
      const last = orders[0];
      let items = [];
      try { items = typeof last.items === 'string' ? JSON.parse(last.items) : (last.items || []); } catch(e) {}
      const productName = items[0] ? items[0].name : 'Producto';
      const date = new Date(last.created_at).toLocaleDateString('es-AR');
      const status = last.status || 'Pendiente';
      const statusClass = status === 'Pendiente' || status === 'En preparación' ? 'pending' : status === 'Enviado' ? 'shipped' : status === 'Entregado' ? 'delivered' : 'pending';
      lastOrderEl.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
          '<div><strong>#ORD-' + String(last.id).padStart(3, '0') + '</strong> - ' + date + '</div>' +
          '<span class="status-badge ' + statusClass + '">' + status + '</span>' +
        '</div>' +
        '<div style="font-size:0.82rem;color:var(--text-light);margin-top:4px">' + productName + '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">' +
          '<strong style="color:var(--primary);font-size:1rem">$' + parseFloat(last.total).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</strong>' +
          '<button class="action-btn" title="Ver pedido" onclick="showUserOrderDetail(' + last.id + ')" style="background:#ddd;color:#333;border:none;padding:6px 14px;border-radius:6px;font-size:0.82rem;cursor:pointer;transition:all 0.3s" onmouseover="this.style.background=\'#cb354e\';this.style.color=\'#fff\'" onmouseout="this.style.background=\'#ddd\';this.style.color=\'#333\'"><i class="fas fa-eye"></i> Ver</button>' +
        '</div>';
    } else {
      lastOrderEl.textContent = 'No realizaste pedidos aún.';
    }
  }

  // Dirección principal
  const mainAddrEl = document.getElementById('userMainAddress');
  if (mainAddrEl) {
    if (addresses.length > 0) {
      const main = addresses[0];
      mainAddrEl.innerHTML = '<strong>' + main.type + '</strong><br>' +
        main.address + ', ' + main.locality +
        (main.city ? '<br>' + main.city : '') +
        (main.zip ? ', CP ' + main.zip : '');
    } else {
      mainAddrEl.textContent = 'No guardaste direcciones aún.';
    }
  }
}

async function renderUserOrders() {
  if (!currentUser) return;
  const container = document.getElementById('userOrdersList');
  const allOrders = await apiGet('/orders');
  const orders = (allOrders || []).filter(o => o.email === currentUser.email);
  const userId = currentUser.id || currentUser.email;

  if (orders.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-box"></i><p>No realizaste pedidos aún.</p></div>';
    return;
  }

  const statusLabels = {
    'Pendiente': 'En preparación',
    'Enviado': 'Enviado',
    'Completado': 'Completado',
    'Cancelado': 'Cancelado'
  };
  const statusColors = {
    'Pendiente': '#e67e22',
    'Enviado': '#3498db',
    'Completado': '#27ae60',
    'Cancelado': '#e74c3c'
  };

  container.innerHTML = '<div class="user-orders-header"><h2>Mis pedidos <span class="user-orders-count">(' + orders.length + ')</span></h2></div>' +
  orders.map(order => {
    let items = [];
    try { items = typeof order.items === 'string' ? JSON.parse(order.items) : (order.items || []); } catch(e) {}
    const firstItem = items[0];
    const status = order.status || 'Pendiente';
    const displayStatus = statusLabels[status] || status;
    const statusColor = statusColors[status] || '#999';
    const date = new Date(order.created_at).toLocaleDateString('es-AR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-');
    const productLine = firstItem ? firstItem.name + (firstItem.qty > 1 ? ' x' + firstItem.qty : '') : 'Producto';

    return '<div class="user-order-card">' +
      '<div class="user-order-top-row">' +
        '<span class="user-order-id">#ORD-' + String(order.id).padStart(3, '0') + '</span>' +
        '<span class="user-order-date">' + date + '</span>' +
        '<span class="user-order-status" style="background:' + statusColor + '20;color:' + statusColor + ';border:1px solid ' + statusColor + '40">' + displayStatus + '</span>' +
      '</div>' +
      '<div class="user-order-middle-row">' +
        '<span class="user-order-product-line">' + productLine + '</span>' +
      '</div>' +
      '<div class="user-order-bottom-row">' +
        '<span class="user-order-total">$' + parseFloat(order.total).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</span>' +
        '<button class="user-order-view-btn" onclick="showUserOrderDetail(' + order.id + ')">Ver</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

async function showUserOrderDetail(orderId) {
  if (!currentUser) return;
  const allOrders = await apiGet('/orders');
  const orders = (allOrders || []).filter(o => o.email === currentUser.email);
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  let items = [];
  try { items = typeof order.items === 'string' ? JSON.parse(order.items) : (order.items || []); } catch(e) {}

  const statusLabels = {
    'Pendiente': 'Pendiente',
    'En preparación': 'En preparación',
    'Enviado': 'Enviado',
    'Completado': 'Completado',
    'Cancelado': 'Cancelado'
  };
  const statusColors = {
    'Pendiente': '#e67e22',
    'En preparación': '#e67e22',
    'Enviado': '#3498db',
    'Completado': '#27ae60',
    'Cancelado': '#e74c3c'
  };
  const status = order.status || 'Pendiente';
  const displayStatus = statusLabels[status] || status;

  const addrType = order.address_type || 'Casa';
  const addrIcon = addrType === 'Casa' ? 'fa-home' : addrType === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
  const hasStructuredAddr = order.address_street || order.address_locality;

  let addressHTML = '';
  if (hasStructuredAddr) {
    addressHTML = '<span class="user-address-badge"><i class="fas ' + addrIcon + '"></i> ' + addrType + '</span>' +
      '<p class="user-address-main">' + (order.address_street || '') + ', ' + (order.address_locality || '') + '</p>' +
      (order.address_instructions ? '<p class="user-address-extra"><em>' + order.address_instructions + '</em></p>' : '') +
      '<p class="user-address-city">' + [order.address_neighborhood, order.address_city, order.address_zip ? 'CP ' + order.address_zip : ''].filter(Boolean).join(', ') + '</p>';
  } else {
    addressHTML = '<span class="user-address-badge"><i class="fas ' + addrIcon + '"></i> ' + addrType + '</span>' +
      '<p class="user-address-main">' + (order.address || '-') + '</p>';
  }

  document.getElementById('userOrderDetailContent').innerHTML =
    '<div class="user-order-detail-header">' +
      '<h3>Pedido #ORD-' + String(order.id).padStart(3, '0') + '</h3>' +
      '<span class="user-order-status" style="background:' + (statusColors[status] || '#999') + '20;color:' + (statusColors[status] || '#999') + ';border:1px solid ' + (statusColors[status] || '#999') + '40">' + displayStatus + '</span>' +
    '</div>' +
    '<p style="color:var(--text-light);font-size:0.85rem;margin-bottom:16px">' + new Date(order.created_at).toLocaleDateString('es-AR') + '</p>' +
    '<h4 style="margin-bottom:8px">Dirección de envío</h4>' +
    '<div class="order-detail-address-box">' + addressHTML + '</div>' +
    '<h4 style="margin-bottom:8px">Productos</h4>' +
    '<div class="user-order-detail-table-wrapper">' +
    '<table class="user-order-detail-table">' +
      '<thead><tr><th>PRODUCTO</th><th>CANT.</th><th>PRECIO</th><th>SUBTOTAL</th></tr></thead>' +
      '<tbody>' +
      items.map(item => {
        const subtotal = item.price * item.qty;
        const img = item.image || '';
        return '<tr>' +
          '<td class="product-name-cell">' +
            (img ? '<img src="' + img + '" alt="" class="order-detail-product-img">' : '') +
            '<span>' + item.name + '</span>' +
          '</td>' +
          '<td>' + item.qty + '</td>' +
          '<td>$' + parseFloat(item.price).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</td>' +
          '<td>$' + parseFloat(subtotal).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</td>' +
        '</tr>';
      }).join('') +
      '</tbody>' +
    '</table>' +
    '</div>' +
    '<div style="border-top:1px solid var(--border);padding-top:12px;margin-top:12px;display:flex;justify-content:space-between;font-weight:700">' +
      '<span>Total</span><span>$' + parseFloat(order.total).toLocaleString('es-AR', {minimumFractionDigits:2}) + '</span>' +
    '</div>';

  document.getElementById('userOrderDetailModal').style.display = 'flex';
}

function closeUserOrderDetail() {
  document.getElementById('userOrderDetailModal').style.display = 'none';
}

function showUserSection(sectionId, btn) {
  const sections = ['panelControl', 'misDatos', 'misPedidos', 'direcciones', 'favoritos'];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const target = document.getElementById(sectionId);
  if (target) target.style.display = 'block';

  document.querySelectorAll('.user-panel-nav-item').forEach(item => {
    item.classList.remove('active');
  });
  if (btn) btn.classList.add('active');

  if (sectionId === 'favoritos') {
    renderUserPanelWishlist();
  }

  if (sectionId === 'panelControl') {
    updateUserPanelStats();
  }

  if (sectionId === 'direcciones') {
    loadUserAddresses();
  }

  if (sectionId === 'misPedidos') {
    renderUserOrders();
  }

  if (sectionId === 'misDatos' && currentUser) {
    document.getElementById('editName').value = currentUser.name || '';
    document.getElementById('editEmail').value = currentUser.email || '';
    document.getElementById('editPhone').value = currentUser.phone || '';
  }
}

function saveUserData() {
  const name = document.getElementById('editName').value;
  const email = document.getElementById('editEmail').value;
  const phone = document.getElementById('editPhone').value;

  if (!name || !email) {
    alert('Por favor completa nombre y email');
    return;
  }

  currentUser.name = name;
  currentUser.email = email;
  currentUser.phone = phone;

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  updateUserPanel();
  alert('Datos guardados correctamente');
}

function renderUserPanelWishlist() {
  const container = document.getElementById('userPanelWishlistItems');
  const emptyState = document.getElementById('userPanelWishlistEmpty');
  
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  container.innerHTML = wishlist.map(p => `
    <div class="wishlist-item">
      <img src="${p.image}" alt="${p.name}" class="wishlist-item-img" onclick="navigateToProductId(${p.id})">
      <div class="wishlist-item-info">
        <div class="wishlist-item-name">${p.name}</div>
        <div class="wishlist-item-price">$${p.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</div>
      </div>
      <button class="wishlist-item-remove" onclick="removeFromWishlist(${p.id}); renderUserPanelWishlist();">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

function checkLoggedInUser() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
  }
}

function updateBottomCartCount() {
  const el = document.querySelector('.bottom-cart-count');
  if (el) {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    el.textContent = total;
  }
}

// ========== SEARCH ==========
function initSearch() {
  const input = document.querySelector('.search-input');
  const mobileInput = document.querySelector('.mobile-search-input');
  const dropdowns = document.querySelectorAll('.search-dropdown');

  function getDropdown(forMobile) {
    if (forMobile || window.innerWidth <= 1024) {
      return document.getElementById('mobileSearchDropdown') || document.getElementById('searchDropdown');
    }
    return document.querySelector('.search-bar .search-dropdown');
  }

  function renderSearchRow(p) {
    return `
      <div class="search-row" onclick="selectSearchResult(${p.id})">
        <img src="${p.image}" alt="${p.name}" class="search-row-img">
        <div class="search-row-info">
          <span class="search-row-name">${p.name}</span>
          <span class="search-row-price">$${p.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
        </div>
      </div>
    `;
  }

  function renderGridCard(p) {
    const starsHtml = renderStars(p.rating);
    const originalPriceHtml = p.originalPrice
      ? `<span class="price-original">${p.originalPrice.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>`
      : '';
    const discountHtml = p.discount > 0
      ? `<div class="discount-badge">-${p.discount}%</div>`
      : '';

    return `
      <div class="product-card">
        <div class="product-img-wrapper" onclick="navigateToProductId(${p.id})">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          ${discountHtml}
          ${soldBadgeHtml(p)}
          <div class="product-actions">
            <button class="product-action-btn" data-tooltip="Vista Rápida" onclick="event.stopPropagation(); quickView(${p.id})"><i class="fas fa-eye"></i></button>
            <button class="product-action-btn ${isInWishlist(p.id) ? 'wishlist-active' : ''}" data-tooltip="Favoritos" onclick="event.stopPropagation(); toggleWishlistBtn(this, ${p.id})"><i class="${isInWishlist(p.id) ? 'fas' : 'far'} fa-heart"></i></button>
            <button class="product-action-btn" data-tooltip="Comparar" onclick="event.stopPropagation(); addToCompare(${p.id}); openCompareModal()"><i class="fas fa-arrows-rotate"></i></button>
          </div>
          <button class="product-buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})"><i class="fas fa-shopping-cart"></i><span class="buy-btn-text">Agregar al carrito</span></button>
        </div>
        <div class="product-info">
          <div class="product-info-content">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-rating">
              <span class="stars">${starsHtml}</span>
              <span class="rating-count">(${p.reviews})</span>
            </div>
            <div class="product-price">
              <span class="price-current">$${p.price.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
              ${originalPriceHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const isMobile = e.target.classList.contains('mobile-search-input');
    const dropdown = getDropdown(isMobile);

    if (!query) {
      if (dropdown) {
        dropdown.innerHTML = '';
        dropdown.classList.remove('active');
      }
      return;
    }

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );

    if (dropdown) {
      if (filtered.length === 0) {
        dropdown.innerHTML = `<div class="search-row"><span class="search-row-name">Sin resultados</span></div>`;
      } else {
        dropdown.innerHTML = filtered.map(renderSearchRow).join('');
      }
      dropdown.classList.add('active');
    }
  }

  if (input) input.addEventListener('input', handleSearch);
  if (mobileInput) mobileInput.addEventListener('input', handleSearch);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar') && !e.target.closest('.mobile-search-bar')) {
      dropdowns.forEach(d => d.classList.remove('active'));
    }
  });
}

function selectSearchResult(id) {
  document.querySelectorAll('.search-dropdown').forEach(d => d.classList.remove('active'));
  navigateToProductId(id);
}

// ========== BANNER SLIDER ==========
let currentSlideIndex = 0;
let bannerSlidesData = [];
let slideInterval;

function renderBanner() {
  const container = document.getElementById('bannerSlides');
  const dotsContainer = document.getElementById('bannerDots');
  if (!container || !bannerSlidesData || bannerSlidesData.length === 0) return;

  if (bannerSlidesData.length === 1) {
    const s = bannerSlidesData[0];
    container.innerHTML = `
      <div class="banner-slide active" data-sort="${s.sort_order ?? ''}" style="background-image: url('${s.image || ''}')">
        <div class="banner-content">
          <span class="banner-tag">${s.title}</span>
          <h1 class="banner-title">${s.subtitle || ''}</h1>
          <a href="${s.link || '#catalogo'}" class="banner-btn">${s.button_text || 'Ver más'}</a>
        </div>
      </div>
    `;
    document.querySelector('.banner-prev').style.display = 'none';
    document.querySelector('.banner-next').style.display = 'none';
    dotsContainer.style.display = 'none';
    container.classList.add('loaded');
    return;
  }

  container.innerHTML = bannerSlidesData.map((s, i) => `
    <div class="banner-slide ${i === 0 ? 'active' : ''}" data-sort="${s.sort_order ?? ''}" style="background-image: url('${s.image || ''}')">
      <div class="banner-content">
        <span class="banner-tag">${s.title}</span>
        <h1 class="banner-title">${s.subtitle || ''}</h1>
        <a href="${s.link || '#catalogo'}" class="banner-btn">${s.button_text || 'Ver más'}</a>
      </div>
    </div>
  `).join('');

  dotsContainer.innerHTML = bannerSlidesData.map((_, i) => `
    <div class="banner-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></div>
  `).join('');

  startSlideInterval();
  container.classList.add('loaded');
}

function startSlideInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

function nextSlide() {
  if (bannerSlidesData.length <= 1) return;
  currentSlideIndex = (currentSlideIndex + 1) % bannerSlidesData.length;
  updateSlide();
}

function prevSlide() {
  if (bannerSlidesData.length <= 1) return;
  currentSlideIndex = (currentSlideIndex - 1 + bannerSlidesData.length) % bannerSlidesData.length;
  updateSlide();
}

function goToSlide(index) {
  currentSlideIndex = index;
  updateSlide();
  startSlideInterval();
}

function updateSlide() {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.banner-dot');
  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlideIndex));
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlideIndex));
}

async function loadBannerSlides() {
  const slides = await apiGet('/slides/active');
  if (slides && slides.length > 0) {
    bannerSlidesData = slides;
  } else {
    bannerSlidesData = [{
      title: 'Nueva Colección',
      subtitle: 'Hasta 50% de descuento',
      button_text: 'Ver Catálogo',
      link: '#catalogo',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop'
    }];
  }
  renderBanner();
}

// ========== SPLIT BANNERS ==========
const defaultSplitBanners = [
  {
    title: 'The Art of Writing',
    subtitle: 'Accesorios premium',
    link: '#catalogo',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=860&h=540&fit=crop',
    button_text: 'Descubrir →',
    position: 1
  },
  {
    title: 'Iconic Shades',
    subtitle: 'Estilo atemporal',
    link: '#catalogo',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=860&h=540&fit=crop',
    button_text: 'Ver Colección →',
    position: 2
  }
];

function renderSplitBanners(banners) {
  const banner1 = document.getElementById('sideBanner1');
  const banner2 = document.getElementById('sideBanner2');
  if (!banner1 || !banner2) return;

  const items = banners.slice(0, 2);
  const containers = [banner1, banner2];

  items.forEach((b, i) => {
    const container = containers[i];
    if (!container) return;
    const rawBtn = (b.button_text || 'Ver más').trim();
    const btnLabel = rawBtn.endsWith('→') ? rawBtn : `${rawBtn} →`;
    container.innerHTML = `
      <img src="${b.image || 'https://placehold.co/860x540'}" alt="${b.title}">
      <div class="side-banner-content">
        <h2>${b.title}</h2>
        <p>${b.subtitle || ''}</p>
        <a href="${b.link || '#catalogo'}" class="side-banner-btn">${btnLabel}</a>
      </div>
    `;
  });
}

async function loadSplitBanners() {
  const banners = await apiGet('/split-banners/active');
  if (banners && banners.length > 0) {
    renderSplitBanners(banners);
  } else {
    renderSplitBanners(defaultSplitBanners);
  }
}

// ========== CACHE ==========
// Normaliza el valor de stock de la API a un número entero >= 0 (o null si no está definido)
function toStock(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.floor(n));
}

function normalizeProduct(p) {
  let images = [];
  if (p.images && Array.isArray(p.images) && p.images.length > 0) {
    images = p.images;
  } else if (p.image) {
    images = [p.image];
  }

  let sizes = [];
  if (p.sizes && typeof p.sizes === 'string' && p.sizes.trim()) {
    sizes = p.sizes.split(',').map(s => s.trim());
  } else {
    sizes = ["S", "M", "L", "XL"];
  }

  let colors = [];
  if (p.colors && typeof p.colors === 'string' && p.colors.trim()) {
    colors = p.colors.split(',').map(c => c.trim());
  } else {
    colors = ["Negro", "Blanco"];
  }

  return {
    id: p.id,
    name: p.name,
    price: parseFloat(p.price),
    originalPrice: p.original_price ? parseFloat(p.original_price) : null,
    discount: p.discount,
    rating: parseFloat(p.rating) || 4.5,
    reviews: p.reviews || 0,
    category: p.category,
    image: images[0] || p.image,
    images: images,
    sold: p.sold === true || p.sold === 'true' || p.sold === 1,
    published: !(p.published === false || p.published === 'false' || p.published === 0),
    stock: toStock(p.stock),
    features: [
      "Tejido de alta calidad",
      "Diseño moderno y cómodo",
      "Perfecto para el día a día"
    ],
    sizes: sizes,
    colors: colors,
    show_sizes: p.show_sizes !== false,
    show_colors: p.show_colors !== false,
    description: p.description,
    specs: {
      "Composición": "Textil",
      "Talla": sizes.join(', '),
      "Peso": "0.3 kg",
      "Origen": "Estados Unidos"
    }
  };
}

function hydrateFromCache() {
  try {
    const cachedProducts = JSON.parse(localStorage.getItem('cachedProducts') || 'null');
    const cachedCategories = JSON.parse(localStorage.getItem('cachedCategories') || 'null');
    if (!cachedProducts || !cachedProducts.length) return false;

    products.length = 0;
    cachedProducts.forEach(p => {
      // Los productos no publicados no se hidratan en la tienda
      if (p.published === false) return;
      products.push(p);
    });
    if (!products.length) return false;

    categories.length = 0;
    categories.push('Todas');
    if (cachedCategories && cachedCategories.length) {
      allCategoriesData = cachedCategories;
      cachedCategories.forEach(c => categories.push(c.name));
    }
    if (categories.length <= 1) {
      const unique = [...new Set(products.map(p => p.category).filter(Boolean))];
      unique.forEach(cat => { if (!categories.includes(cat)) categories.push(cat); });
    }
    return true;
  } catch (e) {
    return false;
  }
}

// ========== INIT ==========
async function initApp() {
  const loadingEl = document.getElementById('loadingView');
  if (loadingEl) loadingEl.style.display = 'flex';

  // Hydrate instantly from cache so refreshes render without "Cargando"
  if (hydrateFromCache()) {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (savedWishlist.length > 0) {
      wishlist = savedWishlist;
      updateWishlistUI();
    }
    renderFilters();
    renderProducts();
    renderCategoriesCarousel();
    if (loadingEl) loadingEl.style.display = 'none';
    // Render the correct view immediately from cached data
    if (window.location.pathname !== '/admin') {
      handleRoute();
    }
  }

  // Check if admin route
  if (window.location.pathname === '/admin') {
    if (loadingEl) loadingEl.style.display = 'none';
    if (localStorage.getItem('adminLoggedIn') === 'true') {
      adminLoggedIn = true;
      showView('admin');
      loadAdminDashboard();
    } else {
      showAdminLogin();
    }
    return;
  }

  // Try to load from API first, fallback to local data
  const apiProducts = await apiGet('/products');
  if (apiProducts && apiProducts.length > 0) {
    products.length = 0;
    apiProducts.forEach(p => {
      // Los productos no publicados solo se ven desde el panel admin, no en la tienda
      if (p.published === false || p.published === 'false' || p.published === 0) return;
      products.push(normalizeProduct(p));
    });
    localStorage.setItem('cachedProducts', JSON.stringify(products));

    // Si el detalle se abrió con datos de caché (sin stock), se repinta con los datos reales
    if (currentView === 'detail' && currentDetailProduct) {
      const detailId = currentDetailProduct.id;
      const keepQty = detailQty;
      showDetail(detailId);
      detailQty = keepQty;
      updateQtyControls();
    }
  }

  const apiCategories = await apiGet('/categories');
  if (apiCategories && apiCategories.length > 0) {
    allCategoriesData = apiCategories;
    categories.length = 0;
    categories.push('Todas');
    apiCategories.forEach(c => categories.push(c.name));
    localStorage.setItem('cachedCategories', JSON.stringify(apiCategories));
  } else {
    allCategoriesData = [];
    categories.length = 0;
    categories.push('Todas');
    const unique = [...new Set(products.map(p => p.category).filter(Boolean))];
    unique.forEach(cat => categories.push(cat));
  }

  // Load wishlist from localStorage
  const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  if (savedWishlist.length > 0) {
    wishlist = savedWishlist;
    updateWishlistUI();
  }

  if (loadingEl) loadingEl.style.display = 'none';

  renderFilters();
  renderProducts();
  renderCategoriesCarousel();
  loadBannerSlides();
  loadSplitBanners();
  initCarousel();
  initMobileMenu();
  initSearch();
  checkLoggedInUser();

  // Load compare list from localStorage
  const savedCompare = JSON.parse(localStorage.getItem('compareList') || '[]');
  if (savedCompare.length > 0) {
    compareList = savedCompare;
    updateCompareUI();
  }

  document.querySelector('.cart-btn')?.addEventListener('click', toggleCart);
  document.getElementById('cartOverlay')?.addEventListener('click', toggleCart);
  document.addEventListener('click', closeFilterDropdown);

  // Handle URL routing (product pages, etc.)
  const routed = handleRoute();
  if (!routed) {
    const savedView = localStorage.getItem('currentView');
    if (savedView && savedView !== 'home' && savedView !== 'loading' && savedView !== 'admin' && savedView !== 'adminLogin') {
      showView(savedView);
    }
  }
}

// ========== ADMIN PANEL ==========
const adminCredentials = { email: 'admin@websofiabou.com', password: 'admin123' };
let adminLoggedIn = false;

function showAdminLogin() {
  showView('adminLogin');
}

function handleAdminLogin() {
  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;

  if (email === adminCredentials.email && password === adminCredentials.password) {
    adminLoggedIn = true;
    localStorage.setItem('adminLoggedIn', 'true');
    showView('admin');
    loadAdminDashboard();
  } else {
    alert('Credenciales incorrectas. Usa: admin@websofiabou.com / admin123');
  }
}

function handleAdminLogout() {
  adminLoggedIn = false;
  localStorage.removeItem('adminLoggedIn');
  document.getElementById('adminView').style.display = 'none';
  window.location.href = 'index.html';
}

function toggleAdminMenu() {
  document.querySelector('.admin-sidebar').classList.toggle('open');
  document.querySelector('.admin-sidebar-overlay').classList.toggle('open');
}

function closeAdminMenu() {
  document.querySelector('.admin-sidebar').classList.remove('open');
  document.querySelector('.admin-sidebar-overlay').classList.remove('open');
}

function showAdminSection(section, el) {
  document.querySelectorAll('.admin-section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));

  document.getElementById('admin' + section.charAt(0).toUpperCase() + section.slice(1)).style.display = 'block';
  el?.classList.add('active');
  closeAdminMenu();

  if (section === 'products') loadAdminProducts();
  else if (section === 'categories') loadAdminCategories();
  else if (section === 'slides') loadAdminSlides();
  else if (section === 'splitBanners') loadAdminSplitBanners();
  else if (section === 'orders') loadAdminOrders();
  else if (section === 'users') loadAdminUsers();
  else if (section === 'reviews') loadAdminReviews();
  else if (section === 'notifications') loadAdminNotifications();
}

async function loadAdminDashboard() {
  const [products, orders, users, subscribers] = await Promise.all([
    apiGet('/products'),
    apiGet('/orders'),
    apiGet('/users'),
    apiGet('/push/subscribers')
  ]);
  document.getElementById('statProducts').textContent = products?.length || 0;
  document.getElementById('statOrders').textContent = orders?.length || 0;
  document.getElementById('statUsers').textContent = users?.length || 0;
  document.getElementById('statSubscribersDash').textContent = subscribers?.count || 0;
  const revenue = (orders || []).reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);
  document.getElementById('statRevenue').textContent = '$' + revenue.toLocaleString('es-AR');
}

async function deleteProduct(id) {
  if (!confirm('¿Eliminar este producto?')) return;
  await apiDelete('/products/' + id);
  loadAdminProducts();
}

async function loadAdminOrders() {
  const orders = await apiGet('/orders');
  const tbody = document.getElementById('adminOrdersTable');
  const noOrders = document.getElementById('noOrdersMsg');
  if (!orders || orders.length === 0) {
    tbody.innerHTML = '';
    noOrders.style.display = 'block';
    return;
  }
  noOrders.style.display = 'none';
  tbody.innerHTML = orders.map(o => {
    const status = o.status || 'Pendiente';
    return `
    <tr>
      <td><strong>#ORD-${String(o.id).padStart(3, '0')}</strong></td>
      <td>${o.customer_name || 'N/A'}</td>
      <td>${new Date(o.created_at).toLocaleDateString('es-AR')}</td>
      <td>$${parseFloat(o.total).toLocaleString('es-AR', {minimumFractionDigits:2})}</td>
      <td>
        <select class="order-status-select status-${status}" onchange="updateOrderStatusDirect(${o.id}, this.value); updateStatusColor(this)">
          <option value="Pendiente" ${status === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
          <option value="Enviado" ${status === 'Enviado' ? 'selected' : ''}>Enviado</option>
          <option value="Completado" ${status === 'Completado' ? 'selected' : ''}>Completado</option>
          <option value="Cancelado" ${status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
        </select>
      </td>
      <td>
        <button class="order-view-btn" onclick='showOrderDetail(${JSON.stringify(o).replace(/'/g, "&#39;")})'>Ver</button>
      </td>
    </tr>
  `}).join('');
}

function updateStatusColor(select) {
  const val = select.value;
  select.className = 'order-status-select status-' + val;
}

let currentOrderDetailId = null;
let selectedCheckoutAddrData = null;

function showOrderDetail(order) {
  currentOrderDetailId = order.id;
  let items = [];
  try { items = typeof order.items === 'string' ? JSON.parse(order.items) : (order.items || []); } catch(e) {}

  document.getElementById('orderDetailId').textContent = '#ORD-' + String(order.id).padStart(3, '0');
  document.getElementById('orderDetailDate').textContent = new Date(order.created_at).toLocaleDateString('es-AR');
  const status = order.status || 'Pendiente';
  const statusSelect = document.getElementById('orderDetailStatus');
  statusSelect.value = status;
  statusSelect.className = 'order-status-select status-' + status;
  document.getElementById('orderDetailCustomer').textContent = order.customer_name || '-';
  document.getElementById('orderDetailEmail').textContent = order.email || '-';
  document.getElementById('orderDetailPhone').textContent = order.phone || '-';
  document.getElementById('orderDetailPayment').textContent = order.payment_method || '-';

  // Address
  const addrType = order.address_type || 'Casa';
  const addrIcon = addrType === 'Casa' ? 'fa-home' : addrType === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
  document.getElementById('orderDetailAddressBadge').innerHTML = '<i class="fas ' + addrIcon + '"></i> ' + addrType;

  const hasStructuredAddr = order.address_street || order.address_locality;
  if (hasStructuredAddr) {
    document.getElementById('orderDetailAddressText').textContent = (order.address_street || '') + ', ' + (order.address_locality || '');
    const instrEl = document.getElementById('orderDetailAddressInstructions');
    if (order.address_instructions) {
      instrEl.textContent = order.address_instructions;
      instrEl.style.display = 'block';
    } else {
      instrEl.style.display = 'none';
    }
    const cityParts = [];
    if (order.address_neighborhood) cityParts.push(order.address_neighborhood);
    if (order.address_city) cityParts.push(order.address_city);
    if (order.address_zip) cityParts.push('CP ' + order.address_zip);
    document.getElementById('orderDetailAddressCity').textContent = cityParts.join(', ');
  } else {
    document.getElementById('orderDetailAddressText').textContent = order.address || '-';
    document.getElementById('orderDetailAddressInstructions').style.display = 'none';
    document.getElementById('orderDetailAddressCity').textContent = '';
  }

  document.getElementById('orderDetailTotal').textContent = '$' + parseFloat(order.total).toLocaleString('es-AR', {minimumFractionDigits:2});

  const tbody = document.getElementById('orderDetailItems');
  tbody.innerHTML = items.map(item => {
    const product = products.find(p => p.id === item.id);
    const img = product ? product.image : '';
    return `
    <tr>
      <td class="order-detail-product-cell">
        ${img ? '<img src="' + img + '" class="order-detail-product-img">' : ''}
        <span>${item.name}</span>
      </td>
      <td></td>
      <td>${item.qty}</td>
      <td>$${parseFloat(item.price).toLocaleString('es-AR', {minimumFractionDigits:2})}</td>
      <td>$${parseFloat(item.price * item.qty).toLocaleString('es-AR', {minimumFractionDigits:2})}</td>
    </tr>
  `}).join('');

  document.getElementById('orderDetailModal').style.display = 'flex';
}

function closeOrderDetailModal() {
  document.getElementById('orderDetailModal').style.display = 'none';
  currentOrderDetailId = null;
}

function printOrderDetail() {
  const modal = document.getElementById('orderDetailModal');
  const content = modal.querySelector('.admin-modal-body').innerHTML;
  const id = document.getElementById('orderDetailId').textContent;
  const win = window.open('', '', 'width=800,height=600');
  win.document.write(`
    <html><head><title>Pedido ${id}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
      h4 { margin: 16px 0 8px; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
      table { width: 100%; border-collapse: collapse; margin: 10px 0; }
      th, td { padding: 8px; text-align: left; border-bottom: 1px solid #eee; font-size: 13px; }
      th { font-size: 11px; text-transform: uppercase; color: #999; }
      .order-detail-product-img { width: 32px; height: 32px; object-fit: cover; border-radius: 4px; margin-right: 8px; vertical-align: middle; }
      .order-detail-product-cell { display: flex; align-items: center; gap: 8px; }
      .order-detail-field label { font-size: 11px; color: #999; display: block; }
      .order-detail-field span { font-size: 13px; }
      .order-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .order-detail-address-box { background: #f5f5f5; padding: 10px; border-radius: 6px; margin: 8px 0; font-size: 13px; }
      .order-detail-total { text-align: right; font-size: 16px; font-weight: bold; margin-top: 12px; border-top: 1px solid #ddd; padding-top: 8px; }
    </style></head><body>
    <h2>Pedido ${id}</h2>
    ${content}
    </body></html>
  `);
  win.document.close();
  win.print();
}

function shareOrderDetail() {
  const id = document.getElementById('orderDetailId').textContent;
  const customer = document.getElementById('orderDetailCustomer').textContent;
  const total = document.getElementById('orderDetailTotal').textContent;
  const text = `Pedido ${id} - Cliente: ${customer} - Total: ${total}`;

  if (navigator.share) {
    navigator.share({ title: 'Pedido ' + id, text: text })
      .catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      alert('Pedido copiado al portapapeles');
    });
  } else {
    prompt('Copia la info del pedido:', text);
  }
}

async function updateOrderStatus() {
  if (!currentOrderDetailId) return;
  const status = document.getElementById('orderDetailStatus').value;
  await apiPut('/orders/' + currentOrderDetailId, { status });
  loadAdminOrders();
}

async function updateOrderStatusDirect(id, status) {
  await apiPut('/orders/' + id, { status });
}

async function loadAdminUsers() {
  const users = await apiGet('/users');
  const allAddresses = await apiGet('/user-addresses');
  const addrCounts = {};
  if (Array.isArray(allAddresses)) {
    allAddresses.forEach(a => { addrCounts[a.user_id] = (addrCounts[a.user_id] || 0) + 1; });
  }
  const tbody = document.getElementById('adminUsersTable');
  if (!users || users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="admin-empty-text">No hay usuarios.</td></tr>';
    return;
  }
  tbody.innerHTML = users.map(u => {
    const isGuest = (u.registration_status || 'Activo') !== 'Activo';
    const stateBadge = isGuest
      ? '<span class="status-badge guest">Sin registro</span>'
      : '<span class="status-badge confirmed">Activo</span>';
    return `
    <tr>
      <td>${u.id}</td>
      <td>${u.first_name} ${u.last_name}</td>
      <td>${u.email}</td>
      <td>${u.phone || '-'}</td>
      <td><span class="status-badge ${addrCounts[u.id] ? 'confirmed' : ''}">${addrCounts[u.id] || 0}</span></td>
      <td>${stateBadge}</td>
      <td>
        <button class="action-btn" title="Ver" onclick='showUserDetail(${JSON.stringify(u)})'><i class="fas fa-eye"></i></button>
      </td>
    </tr>
  `;
  }).join('');
}

async function showUserDetail(user) {
  document.getElementById('userDetailName').textContent = user.first_name + ' ' + user.last_name;
  document.getElementById('userDetailEmail').textContent = user.email;
  document.getElementById('userDetailPhone').textContent = user.phone || '-';
  document.getElementById('userDetailDate').textContent = user.created_at ? new Date(user.created_at).toLocaleDateString('es-AR') : '-';
  const stateEl = document.getElementById('userDetailStatus');
  if (stateEl) {
    stateEl.textContent = (user.registration_status || 'Activo') !== 'Activo' ? 'Sin registro' : 'Activo';
  }
  document.getElementById('userDetailModal').style.display = 'flex';

  // Direcciones de entrega guardadas del usuario
  const addrsEl = document.getElementById('userDetailAddresses');
  if (!addrsEl) return;
  addrsEl.innerHTML = '<p class="admin-empty-text">Cargando direcciones...</p>';
  const addrs = await apiGet('/users/' + user.id + '/addresses');
  if (!Array.isArray(addrs) || addrs.length === 0) {
    addrsEl.innerHTML = '<p class="admin-empty-text">Este usuario no tiene direcciones guardadas.</p>';
    return;
  }
  addrsEl.innerHTML = addrs.map(a => {
    const icon = a.type === 'Casa' ? 'fa-home' : a.type === 'Trabajo' ? 'fa-briefcase' : 'fa-map-marker-alt';
    const cityParts = [];
    if (a.neighborhood) cityParts.push(a.neighborhood);
    if (a.city) cityParts.push(a.city);
    if (a.zip) cityParts.push('CP ' + a.zip);
    return `
      <div class="admin-address-item">
        <span class="admin-address-badge"><i class="fas ${icon}"></i> ${escapeHtml(a.type || 'Casa')}</span>
        <p class="admin-address-main">${escapeHtml(a.address)}${a.locality ? ', ' + escapeHtml(a.locality) : ''}</p>
        ${a.instructions ? '<p class="admin-address-extra">' + escapeHtml(a.instructions) + '</p>' : ''}
        ${cityParts.length ? '<p class="admin-address-extra">' + cityParts.map(escapeHtml).join(', ') + '</p>' : ''}
      </div>
    `;
  }).join('');
}

function closeUserDetailModal() {
  document.getElementById('userDetailModal').style.display = 'none';
}

async function loadAdminReviews() {
  const reviews = await apiGet('/reviews');
  const tbody = document.getElementById('adminReviewsTable');
  if (!reviews || reviews.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="admin-empty-text">No hay valoraciones.</td></tr>';
    return;
  }
  tbody.innerHTML = reviews.map(r => `
    <tr>
      <td>${r.id}</td>
      <td>${r.product_name || 'Producto #' + r.product_id}</td>
      <td>${escapeHtml(r.user_name)}</td>
      <td><span class="stars" style="color:#f5a623">${renderStars(r.rating)}</span></td>
      <td>${r.title ? escapeHtml(r.title) : '-'}</td>
      <td>${r.comment ? escapeHtml(r.comment.substring(0, 60)) + (r.comment.length > 60 ? '...' : '') : '-'}</td>
      <td>${new Date(r.created_at).toLocaleDateString('es-ES')}</td>
      <td>
        <button class="action-btn delete" title="Eliminar" onclick="deleteAdminReview(${r.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

async function deleteAdminReview(id) {
  if (!confirm('¿Eliminar esta valoración?')) return;
  await apiDelete('/reviews/' + id);
  loadAdminReviews();
}

// ========== PRODUCTS MANAGEMENT ==========
let productImages = { 1: null, 2: null, 3: null, 4: null, 5: null };

async function loadAdminProducts() {
  const products = await apiGet('/products');
  const tbody = document.getElementById('adminProductsTable');
  if (!products || products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="admin-empty-text">No hay productos.</td></tr>';
    return;
  }
  tbody.innerHTML = products.map(p => {
    const published = p.published !== false && p.published !== 'false' && p.published !== 0;
    return `
    <tr>
      <td>${p.id}</td>
      <td><img src="${Array.isArray(p.images) ? p.images[0] : p.image}" class="product-img" onerror="this.src='https://placehold.co/50'"></td>
      <td>${p.name} ${p.sold ? '<span class="status-badge cancelled">Vendido</span>' : ''}</td>
      <td>${p.category}</td>
      <td>$${p.price}</td>
      <td>${p.stock || 0}</td>
      <td>
        <span class="admin-switch-wrap admin-table-switch" title="${published ? 'Publicado (visible en la tienda)' : 'No publicado (oculto en la tienda)'}">
          <label class="admin-switch">
            <input type="checkbox" ${published ? 'checked' : ''} onchange="toggleProductPublished(${p.id}, this)">
            <span class="admin-slider"></span>
          </label>
        </span>
      </td>
      <td>
        <button class="action-btn" title="Editar" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" title="Eliminar" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `;}).join('');
}

// Publicar / despublicar un producto desde el switch de la tabla
async function toggleProductPublished(id, checkbox) {
  const published = checkbox.checked;
  const result = await apiPut('/products/' + id + '/published', { published });
  if (!result || result.error) {
    checkbox.checked = !published;
    alert('No se pudo actualizar la publicación del producto');
    return;
  }
  // Reflejar el cambio en el catálogo de la tienda (memoria + caché local) sin re-renderizar todo
  const index = products.findIndex(pr => pr.id === id);
  if (index !== -1) {
    if (!published) {
      products.splice(index, 1);
    } else {
      products[index].published = true;
    }
    renderProducts();
  }
  try {
    const cached = JSON.parse(localStorage.getItem('cachedProducts') || '[]');
    const cachedFiltered = published ? cached : cached.filter(c => c.id !== id);
    localStorage.setItem('cachedProducts', JSON.stringify(cachedFiltered));
  } catch (e) { /* ignorar error de caché */ }
}

function renderProductImageSlot(slot) {
  const preview = document.getElementById('productImagePreview' + slot);
  const placeholder = document.getElementById('productImagePlaceholder' + slot);
  const removeBtn = document.getElementById('productImageRemove' + slot);
  if (!preview || !placeholder) return;  if (productImages[slot]) {
    const src = productImages[slot] instanceof File
      ? (preview.src && preview.src.startsWith('blob:') ? preview.src : URL.createObjectURL(productImages[slot]))
      : productImages[slot];
    preview.src = src;
    preview.style.display = 'block';
    preview.onerror = function () { this.onerror = null; this.src = 'https://placehold.co/200?text=Link+roto'; };
    placeholder.style.display = 'none';
    if (removeBtn) removeBtn.style.display = 'flex';
  } else {
    preview.removeAttribute('src');
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    if (removeBtn) removeBtn.style.display = 'none';
  }
  toggleSoldBadgePreview();
}

function clearProductImageUrlInputs() {
  for (let i = 1; i <= 5; i++) {
    const inp = document.getElementById('productImageUrl' + i);
    if (inp) inp.value = '';
  }
  const legacy = document.getElementById('productImageUrl');
  if (legacy) legacy.value = '';
}

function syncProductImageUrlInputs() {
  for (let i = 1; i <= 5; i++) {
    const inp = document.getElementById('productImageUrl' + i);
    if (!inp) continue;
    const val = productImages[i];
    // No volcar data-URIs (base64) gigantes al input: solo se muestran en preview.
    // El valor sigue en productImages[i] y se conserva al guardar.
    if (typeof val === 'string' && val.trim() && !(val.startsWith('data:') && val.length > 2000)) {
      inp.value = val.trim();
    } else {
      inp.value = '';
    }
  }
}

// Acepta links nuevos https/http y formatos ya guardados en la BD:
// rutas relativas (/uploads/..., uploads/...), data:image/... (base64 viejo) y blob:.
function isValidProductImageUrl(url) {
  if (!url) return false;
  const u = url.trim();
  return /^(https?:\/\/|\/\/|\/|data:image\/|blob:)/i.test(u) ||
    /^[^:\s]+\.(jpg|jpeg|png|gif|webp|avif|svg)(\?.*)?$/i.test(u) ||
    /^uploads\//i.test(u);
}

// ========== TALLAS / COLORES: switch Mostrar en detalle ==========
function toggleShowSizes() {
  const sw = document.getElementById('productShowSizes');
  const inp = document.getElementById('productSizes');
  if (inp) inp.disabled = sw ? !sw.checked : false;
}

function toggleShowColors() {
  const sw = document.getElementById('productShowColors');
  const inp = document.getElementById('productColors');
  if (inp) inp.disabled = sw ? !sw.checked : false;
}

// ========== Producto vendido: switch del modal + etiqueta "Vendido" ==========
function toggleSoldBadgePreview() {
  const sw = document.getElementById('productSold');
  const badge = document.getElementById('productSoldBadgePreview');
  if (!badge) return;
  const hasImage = [1, 2, 3, 4, 5].some(i => !!productImages[i]);
  badge.style.display = (sw && sw.checked && hasImage) ? 'flex' : 'none';
}

function isSoldProduct(p) {
  return !!p && (p.sold === true || p.sold === 'true' || p.sold === 1);
}

function soldBadgeHtml(p) {
  return isSoldProduct(p) ? '<div class="sold-badge">Vendido</div>' : '';
}

// Stub de compatibilidad (los chips se eliminaron del modal)
function syncOptionChips() {}

function showAddProductModal() {
  document.getElementById('productModalTitle').textContent = 'Agregar Producto';
  document.getElementById('productId').value = '';
  document.getElementById('productName').value = '';
  document.getElementById('productPrice').value = '';
  document.getElementById('productOriginalPrice').value = '';
  document.getElementById('productDiscount').value = '';
  document.getElementById('productStock').value = '';
  document.getElementById('productSizes').value = '';
  document.getElementById('productColors').value = '';
  document.getElementById('productDescription').value = '';
  clearProductImageUrlInputs();
  document.getElementById('productShowSizes').checked = true;
  document.getElementById('productShowColors').checked = true;
  toggleShowSizes();
  toggleShowColors();
  const soldSwitch = document.getElementById('productSold');
  if (soldSwitch) soldSwitch.checked = false;
  const publishedSwitch = document.getElementById('productPublished');
  if (publishedSwitch) publishedSwitch.checked = true;
  
  for (let i = 1; i <= 5; i++) {
    productImages[i] = null;
    renderProductImageSlot(i);
    document.getElementById('productImageInput' + i).value = '';
  }
  toggleSoldBadgePreview();
  
  loadProductCategories();
  document.getElementById('productModal').style.display = 'flex';
}

function calcDiscount() {
  const original = parseFloat(document.getElementById('productOriginalPrice').value);
  const sale = parseFloat(document.getElementById('productPrice').value);
  if (original > 0 && sale > 0 && sale < original) {
    const discount = Math.round((1 - sale / original) * 100);
    document.getElementById('productDiscount').value = discount;
  } else {
    document.getElementById('productDiscount').value = '';
  }
}

async function editProduct(id) {
  const product = await apiGet('/products/' + id);
  if (!product) return;
  
  document.getElementById('productModalTitle').textContent = 'Editar Producto';
  document.getElementById('productId').value = product.id;
  document.getElementById('productName').value = product.name;
  document.getElementById('productOriginalPrice').value = product.original_price || '';
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productDiscount').value = product.discount || '';
  document.getElementById('productStock').value = product.stock || 0;
  document.getElementById('productSizes').value = product.sizes || '';
  document.getElementById('productColors').value = product.colors || '';
  document.getElementById('productDescription').value = product.description || '';
  document.getElementById('productShowSizes').checked = product.show_sizes !== false;
  document.getElementById('productShowColors').checked = product.show_colors !== false;
  toggleShowSizes();
  toggleShowColors();
  const soldSwitch = document.getElementById('productSold');
  if (soldSwitch) soldSwitch.checked = product.sold === true || product.sold === 'true' || product.sold === 1;
  const publishedSwitch = document.getElementById('productPublished');
  if (publishedSwitch) publishedSwitch.checked = product.published !== false && product.published !== 'false' && product.published !== 0;
  toggleSoldBadgePreview();
  
  const images = product.images || (product.image ? [product.image] : []);
  for (let i = 1; i <= 5; i++) {
    if (images[i - 1]) {
      productImages[i] = images[i - 1];
    } else {
      productImages[i] = null;
    }
    renderProductImageSlot(i);
    document.getElementById('productImageInput' + i).value = '';
  }
  syncProductImageUrlInputs();
  
  await loadProductCategories(product.category);
  document.getElementById('productModal').style.display = 'flex';
}

async function loadProductCategories(selected) {
  const categories = await apiGet('/categories');
  const select = document.getElementById('productCategory');
  select.innerHTML = '<option value="">Seleccionar categoría</option>';
  if (categories) {
    categories.forEach(c => {
      select.innerHTML += `<option value="${c.name}" ${c.name === selected ? 'selected' : ''}>${c.name}</option>`;
    });
  }
  // Si la carga falló o la categoría del producto ya no existe en la lista,
  // conservarla como opción para no bloquear el guardado al editar.
  if (selected && !Array.from(select.options).some(o => o.value === selected)) {
    select.innerHTML += `<option value="${selected}" selected>${selected}</option>`;
  }
}

function closeProductModal() {
  document.getElementById('productModal').style.display = 'none';
}

function previewProductImage(event, slot) {
  const file = event.target.files[0];
  if (file) {
    productImages[slot] = file;
    const preview = document.getElementById('productImagePreview' + slot);
    if (preview) preview.src = URL.createObjectURL(file);
    renderProductImageSlot(slot);
    const urlInp = document.getElementById('productImageUrl' + slot);
    if (urlInp) urlInp.value = '';
  }
}

function removeProductImage(slot) {
  productImages[slot] = null;
  const input = document.getElementById('productImageInput' + slot);
  if (input) input.value = '';
  const urlInp = document.getElementById('productImageUrl' + slot);
  if (urlInp) urlInp.value = '';
  renderProductImageSlot(slot);
}

function setProductImageByUrl(slot) {
  const urlInp = document.getElementById('productImageUrl' + slot);
  if (!urlInp) return false;
  const url = urlInp.value.trim();
  if (!url) {
    return true;
  }
  if (!isValidProductImageUrl(url)) {
    alert('El link de la foto ' + slot + ' no es válido. Usá https://... o una ruta de imagen válida.');
    urlInp.focus();
    return false;
  }
  productImages[slot] = url;
  const input = document.getElementById('productImageInput' + slot);
  if (input) input.value = '';
  renderProductImageSlot(slot);
  return true;
}

function applyProductImageUrls() {
  for (let i = 1; i <= 5; i++) {
    const urlInp = document.getElementById('productImageUrl' + i);
    if (!urlInp) continue;
    const url = urlInp.value.trim();
    if (!url) continue;
    // Si el input conserva el valor ya guardado (sincronizado al abrir),
    // no hay nada que validar ni que pisar.
    if (typeof productImages[i] === 'string' && productImages[i].trim() === url) continue;
    if (!isValidProductImageUrl(url)) {
      alert('El link de la foto ' + i + ' no es válido. Usá https://... o una ruta de imagen válida.');
      urlInp.focus();
      return false;
    }
    productImages[i] = url;
    const input = document.getElementById('productImageInput' + i);
    if (input) input.value = '';
  }
  return true;
}

function addProductImageByUrl() {
  const legacy = document.getElementById('productImageUrl');
  if (legacy && legacy.value.trim()) {
    const url = legacy.value.trim();
    if (!isValidProductImageUrl(url)) {
      alert('El link no es válido. Usá https://... o una ruta de imagen válida.');
      return;
    }
    const freeSlot = [1, 2, 3, 4, 5].find(i => !productImages[i]);
    if (!freeSlot) {
      alert('Ya hay 5 imágenes. Quitá una con la ✕ para agregar otra por link.');
      return;
    }
    productImages[freeSlot] = url;
    const input = document.getElementById('productImageInput' + freeSlot);
    if (input) input.value = '';
    renderProductImageSlot(freeSlot);
    syncProductImageUrlInputs();
    legacy.value = '';
    return;
  }
  if (!applyProductImageUrls()) return;
  for (let i = 1; i <= 5; i++) renderProductImageSlot(i);
}

async function saveProduct() {
  const id = document.getElementById('productId').value;
  const name = document.getElementById('productName').value.trim();
  const price = document.getElementById('productPrice').value;
  const original_price = document.getElementById('productOriginalPrice').value || null;
  const discount = document.getElementById('productDiscount').value || 0;
  const stock = document.getElementById('productStock').value || 0;
  const category = document.getElementById('productCategory').value;
  const sizes = document.getElementById('productSizes').value.trim();
  const colors = document.getElementById('productColors').value.trim();
  const show_sizes = document.getElementById('productShowSizes') ? document.getElementById('productShowSizes').checked : true;
  const show_colors = document.getElementById('productShowColors') ? document.getElementById('productShowColors').checked : true;
  const sold = document.getElementById('productSold') ? document.getElementById('productSold').checked : false;
  const publishedSwitch = document.getElementById('productPublished');
  const published = publishedSwitch ? publishedSwitch.checked : true;
  const description = document.getElementById('productDescription').value.trim();

  if (!name || !price || !category) {
    alert('Nombre, precio y categoría son requeridos');
    return;
  }

  if (!applyProductImageUrls()) return;

  const saveBtn = document.querySelector('#productModal .admin-modal-save');
  if (saveBtn) saveBtn.disabled = true;
  try {
    const images = [];
    for (let i = 1; i <= 5; i++) {
      if (productImages[i]) {
        if (productImages[i] instanceof File) {
          const fd = new FormData();
          fd.append('file', productImages[i]);
          const res = await fetch('/api/upload', { method: 'POST', body: fd });
          const data = await res.json();
          if (!data.url) {
            alert('Error al subir la imagen ' + i);
            return;
          }
          images.push(data.url);
        } else if (typeof productImages[i] === 'string' && productImages[i].trim()) {
          images.push(productImages[i].trim());
        }
      }
    }

    const data = { name, price, original_price, discount, stock, category, sizes, colors, show_sizes, show_colors, sold, published, images, description };

    let result;
    if (id) {
      result = await apiPut('/products/' + id, data);
    } else {
      result = await apiPost('/products', data);
    }
    if (!result || result.error) {
      alert('No se pudo guardar el producto: ' + ((result && result.error) || 'error de conexión con el servidor'));
      return;
    }

    closeProductModal();
    loadAdminProducts();
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

async function deleteProduct(id) {
  if (!confirm('¿Eliminar este producto?')) return;
  await apiDelete('/products/' + id);
  loadAdminProducts();
}

// ========== CATEGORIES MANAGEMENT ==========
async function loadAdminCategories() {
  const categories = await apiGet('/categories');
  const products = await apiGet('/products');
  const tbody = document.getElementById('adminCategoriesTable');
  
  if (!categories || categories.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="admin-empty-text">No hay categorías.</td></tr>';
    return;
  }

  tbody.innerHTML = categories.map(c => {
    const productCount = products ? products.filter(p => p.category === c.name).length : 0;
    const slug = c.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const imageHtml = c.image 
      ? `<img src="${c.image}" class="product-img" onerror="this.src='https://placehold.co/50'">`
      : `<img src="https://placehold.co/50" class="product-img">`;
    return `
    <tr>
      <td>${c.id}</td>
      <td>${imageHtml}</td>
      <td>${c.name}</td>
      <td>${slug}</td>
      <td>${productCount}</td>
      <td>
        <button class="action-btn" title="Editar" onclick="editCategory(${c.id}, '${c.name}', '${c.image || ''}')"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" title="Eliminar" onclick="deleteCategory(${c.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `}).join('');
}

function showCategoryModal() {
  document.getElementById('categoryModalTitle').textContent = 'Agregar Categoría';
  document.getElementById('categoryId').value = '';
  document.getElementById('categoryName').value = '';
  document.getElementById('categorySlug').value = '';
  document.getElementById('categoryImagePreview').style.display = 'none';
  document.getElementById('categoryImagePlaceholder').style.display = 'block';
  document.getElementById('categoryImageInput').value = '';
  document.getElementById('categoryModal').style.display = 'flex';
}

function editCategory(id, name, image) {
  document.getElementById('categoryModalTitle').textContent = 'Editar Categoría';
  document.getElementById('categoryId').value = id;
  document.getElementById('categoryName').value = name;
  document.getElementById('categorySlug').value = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  if (image) {
    categoryImageData = image;
    document.getElementById('categoryImagePreview').src = image;
    document.getElementById('categoryImagePreview').style.display = 'block';
    document.getElementById('categoryImagePlaceholder').style.display = 'none';
  } else {
    categoryImageData = null;
    document.getElementById('categoryImagePreview').style.display = 'none';
    document.getElementById('categoryImagePlaceholder').style.display = 'block';
  }
  
  document.getElementById('categoryImageInput').value = '';
  document.getElementById('categoryModal').style.display = 'flex';
}

function closeCategoryModal() {
  document.getElementById('categoryModal').style.display = 'none';
}

function generateSlug() {
  const name = document.getElementById('categoryName').value;
  const slug = name.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  document.getElementById('categorySlug').value = slug;
}

let categoryImageData = null;

function previewCategoryImage(event) {
  const file = event.target.files[0];
  if (file) {
    categoryImageData = file;
    const url = URL.createObjectURL(file);
    document.getElementById('categoryImagePreview').src = url;
    document.getElementById('categoryImagePreview').style.display = 'block';
    document.getElementById('categoryImagePlaceholder').style.display = 'none';
  }
}

async function saveCategory() {
  const id = document.getElementById('categoryId').value;
  const name = document.getElementById('categoryName').value.trim();
  
  if (!name) {
    alert('El nombre es requerido');
    return;
  }

  let image = '';
  if (categoryImageData && categoryImageData instanceof File) {
    const fd = new FormData();
    fd.append('file', categoryImageData);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    image = data.url;
  }

  if (id) {
    await apiPut('/categories/' + id, { name, image });
  } else {
    await apiPost('/categories', { name, image });
  }
  
  closeCategoryModal();
  loadAdminCategories();
}

async function deleteCategory(id) {
  if (!confirm('¿Eliminar esta categoría?')) return;
  const result = await apiDelete('/categories/' + id);
  if (result && result.error) {
    alert(result.error);
  }
  loadAdminCategories();
}

// ========== SLIDES MANAGEMENT ==========
let slideImageData = null;

async function loadAdminSlides() {
  const slides = await apiGet('/slides');
  const tbody = document.getElementById('adminSlidesTable');
  if (!slides || slides.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="admin-empty-text">No hay slides.</td></tr>';
    return;
  }
  tbody.innerHTML = slides.map(s => {
    const imageHtml = s.image 
      ? `<img src="${s.image}" class="product-img" onerror="this.src='https://placehold.co/50'">`
      : `<img src="https://placehold.co/50" class="product-img">`;
    return `
    <tr>
      <td>${s.id}</td>
      <td>${imageHtml}</td>
      <td>${s.title}</td>
      <td>${s.subtitle || '-'}</td>
      <td>${s.button_text || '-'}</td>
      <td>${s.sort_order}</td>
      <td><span class="status-badge ${s.active ? 'confirmed' : 'cancelled'}">${s.active ? 'Activo' : 'Inactivo'}</span></td>
      <td>
        <button class="action-btn" title="Editar" onclick="editSlide(${s.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" title="Eliminar" onclick="deleteSlide(${s.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `}).join('');
}

function showSlideModal() {
  document.getElementById('slideModalTitle').textContent = 'Agregar Slide';
  document.getElementById('slideId').value = '';
  document.getElementById('slideTitle').value = '';
  document.getElementById('slideSubtitle').value = '';
  document.getElementById('slideLink').value = '#catalogo';
  document.getElementById('slideButtonText').value = 'Ver Catálogo';
  document.getElementById('slideOrder').value = '0';
  document.getElementById('slideActive').value = 'true';
  document.getElementById('slideImagePreview').style.display = 'none';
  document.getElementById('slideImagePlaceholder').style.display = 'block';
  document.getElementById('slideImageInput').value = '';
  slideImageData = null;
  document.getElementById('slideModal').style.display = 'flex';
}

async function editSlide(id) {
  const slides = await apiGet('/slides');
  const slide = slides.find(s => s.id === id);
  if (!slide) return;
  
  document.getElementById('slideModalTitle').textContent = 'Editar Slide';
  document.getElementById('slideId').value = slide.id;
  document.getElementById('slideTitle').value = slide.title;
  document.getElementById('slideSubtitle').value = slide.subtitle || '';
  document.getElementById('slideLink').value = slide.link || '#';
  document.getElementById('slideButtonText').value = slide.button_text || '';
  document.getElementById('slideOrder').value = slide.sort_order || 0;
  document.getElementById('slideActive').value = slide.active ? 'true' : 'false';
  
  if (slide.image) {
    slideImageData = slide.image;
    document.getElementById('slideImagePreview').src = slide.image;
    document.getElementById('slideImagePreview').style.display = 'block';
    document.getElementById('slideImagePlaceholder').style.display = 'none';
  } else {
    slideImageData = null;
    document.getElementById('slideImagePreview').style.display = 'none';
    document.getElementById('slideImagePlaceholder').style.display = 'block';
  }
  
  document.getElementById('slideModal').style.display = 'flex';
}

function closeSlideModal() {
  document.getElementById('slideModal').style.display = 'none';
}

function previewSlideImage(event) {
  const file = event.target.files[0];
  if (file) {
    slideImageData = file;
    const url = URL.createObjectURL(file);
    document.getElementById('slideImagePreview').src = url;
    document.getElementById('slideImagePreview').style.display = 'block';
    document.getElementById('slideImagePlaceholder').style.display = 'none';
  }
}

async function saveSlide() {
  const id = document.getElementById('slideId').value;
  const title = document.getElementById('slideTitle').value.trim();
  const subtitle = document.getElementById('slideSubtitle').value.trim();
  const link = document.getElementById('slideLink').value.trim();
  const button_text = document.getElementById('slideButtonText').value.trim();
  const sort_order = parseInt(document.getElementById('slideOrder').value) || 0;
  const active = document.getElementById('slideActive').value === 'true';
  
  if (!title) {
    alert('El título es requerido');
    return;
  }

  let image = '';
  if (slideImageData && slideImageData instanceof File) {
    const fd = new FormData();
    fd.append('file', slideImageData);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    image = data.url;
  }

  const payload = { title, subtitle, link, image, button_text, sort_order, active };
  
  if (id) {
    await apiPut('/slides/' + id, payload);
  } else {
    await apiPost('/slides', payload);
  }
  
  closeSlideModal();
  loadAdminSlides();
}

async function deleteSlide(id) {
  if (!confirm('¿Eliminar este slide?')) return;
  await apiDelete('/slides/' + id);
  loadAdminSlides();
}

// ========== SPLIT BANNERS MANAGEMENT ==========
let splitBannerImageData = null;

async function loadAdminSplitBanners() {
  const banners = await apiGet('/split-banners');
  const tbody = document.getElementById('adminSplitBannersTable');
  if (!banners || banners.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="admin-empty-text">No hay banners.</td></tr>';
    return;
  }
  tbody.innerHTML = banners.map(b => {
    const imageHtml = b.image 
      ? `<img src="${b.image}" class="product-img" onerror="this.src='https://placehold.co/50'">`
      : `<img src="https://placehold.co/50" class="product-img">`;
    return `
    <tr>
      <td>${b.id}</td>
      <td>${imageHtml}</td>
      <td>${b.title}</td>
      <td>${b.subtitle || '-'}</td>
      <td>${b.button_text || '-'}</td>
      <td>${b.position}</td>
      <td><span class="status-badge ${b.active ? 'confirmed' : 'cancelled'}">${b.active ? 'Activo' : 'Inactivo'}</span></td>
      <td>
        <button class="action-btn" title="Editar" onclick="editSplitBanner(${b.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" title="Eliminar" onclick="deleteSplitBanner(${b.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `}).join('');
}

function showSplitBannerModal() {
  document.getElementById('splitBannerModalTitle').textContent = 'Agregar Banner';
  document.getElementById('splitBannerId').value = '';
  document.getElementById('splitBannerTitle').value = '';
  document.getElementById('splitBannerSubtitle').value = '';
  document.getElementById('splitBannerLink').value = '#catalogo';
  document.getElementById('splitBannerButtonText').value = 'Descubrir →';
  document.getElementById('splitBannerPosition').value = '1';
  document.getElementById('splitBannerActive').value = 'true';
  document.getElementById('splitBannerImagePreview').style.display = 'none';
  document.getElementById('splitBannerImagePlaceholder').style.display = 'block';
  document.getElementById('splitBannerImageInput').value = '';
  splitBannerImageData = null;
  document.getElementById('splitBannerModal').style.display = 'flex';
}

async function editSplitBanner(id) {
  const banners = await apiGet('/split-banners');
  const banner = banners.find(b => b.id === id);
  if (!banner) return;
  
  document.getElementById('splitBannerModalTitle').textContent = 'Editar Banner';
  document.getElementById('splitBannerId').value = banner.id;
  document.getElementById('splitBannerTitle').value = banner.title;
  document.getElementById('splitBannerSubtitle').value = banner.subtitle || '';
  document.getElementById('splitBannerLink').value = banner.link || '#';
  document.getElementById('splitBannerButtonText').value = banner.button_text || '';
  document.getElementById('splitBannerPosition').value = banner.position || 1;
  document.getElementById('splitBannerActive').value = banner.active ? 'true' : 'false';
  
  if (banner.image) {
    splitBannerImageData = banner.image;
    document.getElementById('splitBannerImagePreview').src = banner.image;
    document.getElementById('splitBannerImagePreview').style.display = 'block';
    document.getElementById('splitBannerImagePlaceholder').style.display = 'none';
  } else {
    splitBannerImageData = null;
    document.getElementById('splitBannerImagePreview').style.display = 'none';
    document.getElementById('splitBannerImagePlaceholder').style.display = 'block';
  }
  
  document.getElementById('splitBannerModal').style.display = 'flex';
}

function closeSplitBannerModal() {
  document.getElementById('splitBannerModal').style.display = 'none';
}

function previewSplitBannerImage(event) {
  const file = event.target.files[0];
  if (file) {
    splitBannerImageData = file;
    const url = URL.createObjectURL(file);
    document.getElementById('splitBannerImagePreview').src = url;
    document.getElementById('splitBannerImagePreview').style.display = 'block';
    document.getElementById('splitBannerImagePlaceholder').style.display = 'none';
  }
}

async function saveSplitBanner() {
  const id = document.getElementById('splitBannerId').value;
  const title = document.getElementById('splitBannerTitle').value.trim();
  const subtitle = document.getElementById('splitBannerSubtitle').value.trim();
  const link = document.getElementById('splitBannerLink').value.trim();
  const button_text = document.getElementById('splitBannerButtonText').value.trim();
  const position = parseInt(document.getElementById('splitBannerPosition').value) || 1;
  const active = document.getElementById('splitBannerActive').value === 'true';
  
  if (!title) {
    alert('El título es requerido');
    return;
  }

  let image = '';
  if (splitBannerImageData && splitBannerImageData instanceof File) {
    const fd = new FormData();
    fd.append('file', splitBannerImageData);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    image = data.url;
  }

  const payload = { title, subtitle, link, image, button_text, position, active };
  
  if (id) {
    await apiPut('/split-banners/' + id, payload);
  } else {
    await apiPost('/split-banners', payload);
  }
  
  closeSplitBannerModal();
  loadAdminSplitBanners();
}

async function deleteSplitBanner(id) {
  if (!confirm('¿Eliminar este banner?')) return;
  await apiDelete('/split-banners/' + id);
  loadAdminSplitBanners();
}

(function() {
  document.addEventListener('click', function(e) {
    const buyBtn = e.target.closest('.product-buy-btn');
    if (!buyBtn) return;
    if (window.innerWidth > 768) return;
    const card = buyBtn.closest('.product-card');
    if (!card) return;
    card.classList.add('show-actions');
    clearTimeout(card._hideActionsTimer);
    card._hideActionsTimer = setTimeout(function() {
      card.classList.remove('show-actions');
    }, 3000);
  });
})();

// ========== NAV LINK ACTIVO ==========
// Mueve la clase .active al enlace clickeado y la sincroniza
// entre el navbar de PC (.navbar-inner) y el menú móvil (.mobile-nav).
document.addEventListener('click', function (e) {
  const link = e.target.closest('.nav-link');
  if (!link) return;

  const label = link.textContent.trim();
  document.querySelectorAll('.nav-link').forEach(function (l) {
    l.classList.toggle('active', l.textContent.trim() === label);
  });
});

document.addEventListener('DOMContentLoaded', initApp);

// ========== NOTIFICACIONES PUSH ==========
// ==== Panel admin: enviar notificaciones ====
// Clave de administrador para el envío de notificaciones (se pide una vez)
function getAdminNotifyKey() {
  let key = localStorage.getItem('adminNotifyKey');
  if (!key) {
    key = prompt('Clave de administrador para enviar notificaciones:');
    if (!key) return '';
    localStorage.setItem('adminNotifyKey', key);
  }
  return key;
}
function resetAdminNotifyKey() {
  localStorage.removeItem('adminNotifyKey');
}

async function loadAdminNotifications() {
  const subs = await apiGet('/push/subscribers');
  if (!subs) return;
  document.getElementById('statSubscribers').textContent = subs.count;
  const list = document.getElementById('subscriberDetails');
  if (!list) return;
  if (!subs.list || subs.list.length === 0) {
    list.innerHTML = '<p style="color:#888;font-size:13px;">Todavía no hay suscriptores.</p>';
    return;
  }
  list.innerHTML = `
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <thead>
        <tr style="text-align:left;color:#666;border-bottom:2px solid #eee;">
          <th style="padding:8px 6px;">Dispositivo</th>
          <th style="padding:8px 6px;">Fecha</th>
          <th style="padding:8px 6px;">Endpoint</th>
        </tr>
      </thead>
      <tbody>
        ${subs.list.map(s => `
          <tr style="border-bottom:1px solid #f2f2f2;">
            <td style="padding:8px 6px;"><i class="fas fa-mobile-alt"></i> ${s.device}</td>
            <td style="padding:8px 6px;">${new Date(s.created_at).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' })}</td>
            <td style="padding:8px 6px;color:#999;font-family:monospace;font-size:11px;">…${s.endpoint_last}</td>
          </tr>`).join('')}
      </tbody>
    </table>`;
  // Resumen en el acordeón (contraído por defecto)
  const resumen = document.getElementById('subscriberList');
  if (resumen) {
    resumen.innerHTML = `
      <a href="#" onclick="toggleSubscriberDetails(); return false;"
         style="text-decoration:none;color:#333;font-size:13px;font-weight:bold;">
        <span id="subscriberToggleIcon">▼</span> ${subs.count} dispositivo${subs.count === 1 ? '' : 's'} con notificaciones activas
      </a>`;
  }
}

// Muestra/oculta la lista de dispositivos (acordeón)
function toggleSubscriberDetails() {
  const det = document.getElementById('subscriberDetails');
  const icon = document.getElementById('subscriberToggleIcon');
  const abierto = det.style.display !== 'none';
  det.style.display = abierto ? 'none' : 'block';
  if (icon) icon.textContent = abierto ? '▼' : '▲';
}

async function sendAdminNotification() {
  const title = document.getElementById('notifTitle').value.trim();
  const body = document.getElementById('notifBody').value.trim();
  const url = document.getElementById('notifUrl').value.trim();
  const result = document.getElementById('notifResult');
  const btn = document.getElementById('sendNotifBtn');

  if (!title || !body) {
    result.style.color = '#e91e63';
    result.textContent = '⚠️ Completá el título y el mensaje.';
    return;
  }
  if (!confirm(`¿Enviar la notificación a todos los suscriptores?`)) return;

  btn.disabled = true;
  btn.textContent = 'Enviando...';
  result.textContent = '';

  const resp = await apiPost('/push/send', { title, body, url: url || '/' }, { 'x-admin-key': getAdminNotifyKey() });
  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar a todos';

  if (resp && resp.ok) {
    result.style.color = '#2e7d32';
    result.textContent = `✅ Enviada a ${resp.sent} de ${resp.total} suscriptores.` +
      (resp.removed ? ` (${resp.removed} suscripciones expiradas eliminadas)` : '');
    document.getElementById('notifTitle').value = '';
    document.getElementById('notifBody').value = '';
    document.getElementById('notifUrl').value = '';
    loadAdminNotifications();
  } else {
    result.style.color = '#e91e63';
    result.textContent = '❌ ' + (resp.error || 'Error al enviar. Revisá la consola del servidor.');
    // Ante cualquier fallo, se borra la clave para que se vuelva a pedir en el próximo intento
    resetAdminNotifyKey();
  }
}

// ==== Lado cliente: suscripción del usuario ====
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; ++i) arr[i] = raw.charCodeAt(i);
  return arr;
}

async function subscribeUserToPush() {
  try {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    if (!('Notification' in window)) return;

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    const reg = await navigator.serviceWorker.ready;
    const vapidRes = await fetch('/api/push/vapid-public');
    const { publicKey } = await vapidRes.json();

    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      });
    }
    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint, keys: sub.toJSON().keys })
    });
    localStorage.setItem('pushSubscribed', '1');
  } catch (e) {
    console.warn('No se pudo suscribir a notificaciones:', e);
  }
}

// Banner discreto "Recibir novedades" en la esquina inferior izquierda
function maybeShowPushBanner() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return;
  // Solo mostrar el aviso dentro de la app instalada (PWA en modo standalone),
  // nunca en el navegador antes de instalarla.
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true; // iOS
  if (!isStandalone) return;
  if (localStorage.getItem('pushSubscribed')) return;
  // Si eligió "Ahora no", reintentar en 3 días
  const deferred = localStorage.getItem('pushDeferred');
  if (deferred && (Date.now() - parseInt(deferred, 10)) < 3 * 24 * 60 * 60 * 1000) return;
  if (Notification.permission === 'denied') return;
  if (Notification.permission === 'granted') {
    subscribeUserToPush();
    return;
  }
  setTimeout(() => {
    if (localStorage.getItem('pushSubscribed')) return;
    const banner = document.createElement('div');
    banner.id = 'pushSubscribeBanner';
    banner.style.cssText = 'position:fixed;bottom:20px;left:16px;z-index:9998;background:#1f1f1f;color:#fff;padding:14px 16px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.35);font-size:14px;max-width:280px;';
    banner.innerHTML = `
      <div style="font-weight:bold;margin-bottom:6px;">🔔 Novedades de Sofia Boutique</div>
      <div style="font-size:12px;opacity:.85;margin-bottom:10px;line-height:1.5;">¿Querés recibir avisos de ofertas y nuevos productos?</div>
      <div style="display:flex;gap:8px;">
        <button id="pushYes" style="flex:1;background:#e91e63;color:#fff;border:none;padding:8px 0;border-radius:8px;font-weight:bold;cursor:pointer;">Sí, avisar</button>
        <button id="pushNo" style="background:transparent;color:#aaa;border:none;cursor:pointer;font-size:12px;">Ahora no</button>
      </div>`;
    document.body.appendChild(banner);
    document.getElementById('pushYes').onclick = () => { localStorage.setItem('pushSubscribed', '1'); subscribeUserToPush(); banner.remove(); };
    document.getElementById('pushNo').onclick = () => { localStorage.setItem('pushDeferred', Date.now()); banner.remove(); };
  }, 1500); // en la app instalada, mostrar el aviso apenas se abre (espera breve para que la UI cargue)
}

document.addEventListener('DOMContentLoaded', maybeShowPushBanner);
