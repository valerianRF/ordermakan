/* ============================================================
   DISHDASH - Application Logic
   ============================================================ */

// -------------------------------------------------------
// DATA
// -------------------------------------------------------
const mockRestaurants = [
    {
        id: 1,
        name: "Ayam Goreng Berkah",
        category: "ayam",
        rating: 4.8,
        reviews: 2341,
        distance: "1.2 km",
        time: "20 min",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
        promo: "Diskon 20%",
        menu: [
            { id: 101, name: "Ayam Bakar Madu", price: 35000, description: "Ayam bakar bumbu madu spesial dengan sambal lalapan segar", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=400&q=80" },
            { id: 102, name: "Ayam Goreng Kremes", price: 32000, description: "Ayam goreng dengan taburan kremes gurih renyah", image: "https://images.unsplash.com/photo-1626082896492-766af4eb6501?auto=format&fit=crop&w=400&q=80" },
            { id: 103, name: "Paket Hemat Keluarga", price: 120000, description: "4 potong ayam + nasi + es teh (untuk 4 orang)", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80" }
        ]
    },
    {
        id: 2,
        name: "Kopi Kenangan Mantan",
        category: "minuman",
        rating: 4.9,
        reviews: 5820,
        distance: "0.5 km",
        time: "10 min",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        promo: "Beli 1 Gratis 1",
        menu: [
            { id: 201, name: "Kopi Kenangan Mantan", price: 18000, description: "Es Kopi Susu gula aren original yang legendaris", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=400&q=80" },
            { id: 202, name: "Thai Tea Liat Kamu", price: 15000, description: "Thai tea manis segar dengan susu kental", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80" },
            { id: 203, name: "Matcha Latte", price: 22000, description: "Matcha premium Jepang dengan susu oat", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80" }
        ]
    },
    {
        id: 3,
        name: "Bakmi GM – Thamrin",
        category: "bakmi",
        rating: 4.7,
        reviews: 1980,
        distance: "2.5 km",
        time: "35 min",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
        promo: "Voucher Rp 10rb",
        menu: [
            { id: 301, name: "Bakmi Ayam Special", price: 42000, description: "Bakmi legendaris dengan topping ayam cincang dan pangsit", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=80" },
            { id: 302, name: "Pangsit Goreng (5pcs)", price: 25000, description: "Pangsit goreng renyah isi daging cincang", image: "https://images.unsplash.com/photo-1541696497-3958aed62e9d?auto=format&fit=crop&w=400&q=80" }
        ]
    },
    {
        id: 4,
        name: "Martabak Pecenongan 78",
        category: "jajanan",
        rating: 4.6,
        reviews: 3150,
        distance: "3.1 km",
        time: "25 min",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
        promo: "Gratis Ongkir",
        menu: [
            { id: 401, name: "Martabak Manis Keju", price: 85000, description: "Martabak manis tebal isi keju melimpah & cokelat", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80" },
            { id: 402, name: "Martabak Telur Spesial", price: 75000, description: "Martabak telur dengan daging sapi dan daun bawang", image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&q=80" }
        ]
    },

    {
        id: 6,
        name: "Sushi Tei – Grand Indonesia",
        category: "barat",
        rating: 4.8,
        reviews: 2870,
        distance: "4.2 km",
        time: "40 min",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
        promo: "Bank Promo",
        menu: [
            { id: 601, name: "Salmon Sashimi (6pcs)", price: 65000, description: "Ikan salmon segar premium pilihan dari Norwegia", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80" },
            { id: 602, name: "Dragon Roll (8pcs)", price: 80000, description: "Roll alpukat, udang tempura, saus pedas manis", image: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=400&q=80" }
        ]
    }
];

// -------------------------------------------------------
// STATE
// -------------------------------------------------------
let cart = [];
let orderHistory = [];
let activeCategory = 'all';
let currentView = 'home';
const ONGKIR = 5000;
const LAYANAN = 2000;

// -------------------------------------------------------
// DOM REFERENCES
// -------------------------------------------------------
const featuredGrid = document.getElementById('featured-restaurants');
const historyList = document.getElementById('order-history-list');
const locationPicker = document.getElementById('location-picker-btn');
const currentLocationSpan = document.getElementById('current-location');
const addressModal = document.getElementById('address-modal');
const restaurantHeader = document.getElementById('restaurant-detail-header');
const menuContainer = document.getElementById('menu-container');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsList = document.getElementById('cart-items-list');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count-badge');
const checkoutBtn = document.getElementById('checkout-btn');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartOngkir = document.getElementById('cart-ongkir');
const cartService = document.getElementById('cart-service');

// -------------------------------------------------------
// INIT
// -------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants(mockRestaurants);
    setupEventListeners();
    initPromoSlider();
});

// -------------------------------------------------------
// PROMO SLIDER
// -------------------------------------------------------
let promoIndex = 0;
let promoInterval;
const PROMO_COUNT = 3;

function initPromoSlider() {
    const nav = document.getElementById('promo-nav');
    for (let i = 0; i < PROMO_COUNT; i++) {
        const dot = document.createElement('div');
        dot.className = 'promo-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToPromo(i));
        nav.appendChild(dot);
    }
    startPromoAuto();

    document.getElementById('promo-prev').addEventListener('click', () => {
        goToPromo((promoIndex - 1 + PROMO_COUNT) % PROMO_COUNT);
    });
    document.getElementById('promo-next').addEventListener('click', () => {
        goToPromo((promoIndex + 1) % PROMO_COUNT);
    });
}

function goToPromo(index) {
    promoIndex = index;
    document.getElementById('promo-track').style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.promo-dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
    });
    resetPromoAuto();
}

function startPromoAuto() {
    promoInterval = setInterval(() => goToPromo((promoIndex + 1) % PROMO_COUNT), 4000);
}

function resetPromoAuto() {
    clearInterval(promoInterval);
    startPromoAuto();
}

// -------------------------------------------------------
// EVENT LISTENERS
// -------------------------------------------------------
function setupEventListeners() {
    // Cart
    cartToggle.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);

    // Location
    locationPicker.addEventListener('click', openAddressModal);

    // Overlay
    overlay.addEventListener('click', () => {
        if (cartSidebar.classList.contains('open')) toggleCart();
        closeAddressModal();
    });

    // Category Filter
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const category = item.getAttribute('data-category');
            document.querySelectorAll('.category-item').forEach(c => c.classList.remove('active'));

            if (activeCategory === category) {
                activeCategory = 'all';
                renderRestaurants(mockRestaurants);
            } else {
                item.classList.add('active');
                activeCategory = category;
                let filtered = mockRestaurants;
                if (category === 'terdekat') {
                    filtered = [...mockRestaurants].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
                } else if (category === 'promo') {
                    filtered = mockRestaurants.filter(r => r.promo);
                } else {
                    filtered = mockRestaurants.filter(r => r.category === category);
                }
                renderRestaurants(filtered);
            }
        });
    });

    // Sort Pills
    document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const sort = pill.getAttribute('data-sort');
            let sorted = [...mockRestaurants];
            if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
            if (sort === 'jarak') sorted.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
            renderRestaurants(sorted);
        });
    });

    // Search
    document.getElementById('food-search').addEventListener('input', e => {
        const q = e.target.value.toLowerCase();
        const filtered = mockRestaurants.filter(r =>
            r.name.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q)
        );
        renderRestaurants(filtered);
    });

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('error', 'Keranjang Kosong', 'Tambahkan makanan dulu ya!');
            return;
        }
        processCheckout();
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        document.getElementById('main-header').classList.toggle('scrolled', window.scrollY > 20);
    });
}

// -------------------------------------------------------
// RENDER RESTAURANTS
// -------------------------------------------------------
function renderRestaurants(restaurants) {
    if (restaurants.length === 0) {
        featuredGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; padding: 64px 0; color: var(--text-muted);">
                <div style="font-size:48px; margin-bottom:12px;">🔍</div>
                <p style="font-size:16px; font-weight:600;">Restoran tidak ditemukan</p>
                <p style="font-size:13px; margin-top:6px;">Coba kata kunci lain</p>
            </div>
        `;
        return;
    }

    featuredGrid.innerHTML = '';
    restaurants.forEach(res => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <div class="res-img-wrapper">
                <img src="${res.image}" alt="${res.name}" class="res-img" loading="lazy">
                ${res.promo ? `<div class="res-badge">${res.promo}</div>` : ''}
                <button class="res-fav-btn" title="Favoritkan">🤍</button>
            </div>
            <div class="res-info">
                <h4 class="res-name">${res.name}</h4>
                <div class="res-meta">
                    <span class="res-rating">⭐ ${res.rating}</span>
                    <span class="res-divider">•</span>
                    <span>${res.reviews.toLocaleString('id-ID')} ulasan</span>
                    <span class="res-divider">•</span>
                    <span style="text-transform:capitalize">${res.category}</span>
                </div>
                <div class="res-time-chip">
                    <div class="chip">🕐 ${res.time}</div>
                    <div class="chip">📍 ${res.distance}</div>
                </div>
            </div>
        `;

        // Favourite toggle
        card.querySelector('.res-fav-btn').addEventListener('click', e => {
            e.stopPropagation();
            const btn = e.currentTarget;
            const isFav = btn.textContent === '❤️';
            btn.textContent = isFav ? '🤍' : '❤️';
            showToast(isFav ? 'info' : 'success',
                isFav ? 'Dihapus dari Favorit' : 'Ditambahkan ke Favorit',
                isFav ? `${res.name} dihapus` : `${res.name} disimpan`
            );
        });

        card.addEventListener('click', () => openRestaurant(res));
        featuredGrid.appendChild(card);
    });
}

// -------------------------------------------------------
// RESTAURANT DETAIL
// -------------------------------------------------------
function openRestaurant(res) {
    showView('restaurant');

    restaurantHeader.innerHTML = `
        <div class="res-header-detail">
            <img src="${res.image}" alt="${res.name}">
            <div class="res-header-info">
                <h1>${res.name}</h1>
                <div class="res-meta" style="font-size:14px; margin-top:6px;">
                    <span class="res-rating">⭐ ${res.rating}</span>
                    <span class="res-divider">•</span>
                    <span>${res.reviews.toLocaleString('id-ID')} ulasan</span>
                    <span class="res-divider">•</span>
                    <span style="text-transform:capitalize">${res.category}</span>
                </div>
                <div class="res-stats-row">
                    <div class="res-stat">
                        <div class="res-stat-value">🕐 ${res.time}</div>
                        <div class="res-stat-label">Est. Waktu</div>
                    </div>
                    <div class="res-stat">
                        <div class="res-stat-value">📍 ${res.distance}</div>
                        <div class="res-stat-label">Jarak</div>
                    </div>
                    <div class="res-stat">
                        <div class="res-stat-value">⭐ ${res.rating}</div>
                        <div class="res-stat-label">Rating</div>
                    </div>
                </div>
                <div class="res-promos">
                    ${res.promo ? `<span class="promo-tag red">🏷️ ${res.promo}</span>` : ''}
                    <span class="promo-tag">🚚 Gratis Ongkir s/d 10rb</span>
                    <span class="promo-tag">💳 Cashback DishPay</span>
                </div>
            </div>
        </div>
    `;

    menuContainer.innerHTML = res.menu.length > 0 ? `
        <div class="menu-section">
            <h4 class="menu-section-title">Menu Pilihan</h4>
            <div class="menu-grid">
                ${res.menu.map(item => `
                    <div class="menu-card">
                        <div class="menu-item-info">
                            <p class="menu-item-name">${item.name}</p>
                            <p class="menu-item-desc">${item.description}</p>
                            <div class="menu-item-footer">
                                <p class="menu-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
                                <button class="add-item-btn" onclick="addToCart('${res.name}', ${item.id}, '${item.name}', ${item.price}, '${item.image}')" title="Tambah ke keranjang">+</button>
                            </div>
                        </div>
                        <img class="menu-img" src="${item.image}" alt="${item.name}" loading="lazy">
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '<p style="color:var(--text-muted)">Menu tidak tersedia.</p>';
}

// -------------------------------------------------------
// VIEW MANAGEMENT
// -------------------------------------------------------
function showView(view) {
    currentView = view;

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    const navMap = { home: 'nav-home', history: 'nav-history', profile: 'nav-profile' };
    if (navMap[view]) document.getElementById(navMap[view])?.classList.add('active');

    // Switch Views
    const views = ['home', 'restaurant', 'history', 'tracking', 'profile'];
    views.forEach(v => {
        const el = document.getElementById(v + '-view');
        if (el) el.classList.remove('active');
    });

    const target = document.getElementById(view + '-view');
    if (target) target.classList.add('active');

    if (view === 'history') renderHistory();
    if (view === 'profile') updateProfileStats();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// -------------------------------------------------------
// CART
// -------------------------------------------------------
function addToCart(resName, itemId, itemName, price, image) {
    const existing = cart.find(i => i.id === itemId);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: itemId, name: itemName, price, qty: 1, restaurant: resName, image: image || '' });
    }
    updateCartUI();
    animateCartCount();
    showToast('success', 'Ditambahkan!', `${itemName} masuk ke keranjang`);

    if (!cartSidebar.classList.contains('open')) {
        toggleCart();
    }
}

function animateCartCount() {
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth; // reflow
    cartCount.classList.add('bump');
    setTimeout(() => cartCount.classList.remove('bump'), 300);
}

function toggleCart() {
    const isOpen = cartSidebar.classList.contains('open');
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('active', !isOpen);
}

function updateCartUI() {
    const totalQty = cart.reduce((a, c) => a + c.qty, 0);
    cartCount.textContent = totalQty;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <p>Keranjang masih kosong</p>
            </div>
        `;
        updateCartSummary(0);
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item-row">
            <div class="cart-item-details">
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-resto">${item.restaurant}</p>
                <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <div class="qty-control">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
    updateCartSummary(subtotal);
}

function updateCartSummary(subtotal) {
    const ongkir = subtotal > 0 ? ONGKIR : 0;
    const layanan = subtotal > 0 ? LAYANAN : 0;
    const total = subtotal + ongkir + layanan;

    cartSubtotal.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
    cartOngkir.textContent = ongkir > 0 ? `Rp ${ongkir.toLocaleString('id-ID')}` : 'Rp 0';
    cartService.textContent = layanan > 0 ? `Rp ${layanan.toLocaleString('id-ID')}` : 'Rp 0';
    cartTotalPrice.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
        showToast('info', 'Dihapus', `${item.name} dihapus dari keranjang`);
    }
    updateCartUI();
}

// -------------------------------------------------------
// CHECKOUT & TRACKING
// -------------------------------------------------------
function processCheckout() {
    const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const total = subtotal + ONGKIR + LAYANAN;
    const items = [...cart];
    const timestamp = new Date().toLocaleString('id-ID', {
        day: '2-digit', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });

    const resData = mockRestaurants.find(r => r.name === items[0].restaurant);

    orderHistory.unshift({
        id: 'DD-' + Math.floor(Math.random() * 1000000),
        items,
        subtotal,
        total: `Rp ${total.toLocaleString('id-ID')}`,
        time: timestamp,
        restaurant: items[0].restaurant,
        restaurantImage: resData?.image || ''
    });

    cart = [];
    updateCartUI();
    toggleCart();

    showView('tracking');

    // Reset tracking UI
    resetTrackingUI();
    setTimeout(() => simulateTracking(resData), 600);
}

function resetTrackingUI() {
    const driver = document.getElementById('driver-marker');
    const progressBar = document.getElementById('tracking-progress-bar');
    const statusText = document.getElementById('tracking-status');
    const resMarker = document.getElementById('restaurant-marker');

    driver.style.left = '10%';
    progressBar.style.width = '0%';
    statusText.textContent = 'Mencari driver terdekat...';
    resMarker.innerHTML = '🏪';
    resMarker.style.border = '2px solid #E5E7EB';
    resMarker.style.transform = 'translate(-50%, -50%)';

    // Reset steps
    for (let i = 1; i <= 4; i++) {
        const step = document.getElementById('step-' + i);
        step.classList.remove('active', 'done');
    }
    document.getElementById('step-1').classList.add('active');
}

function setTrackingStep(step) {
    for (let i = 1; i <= 4; i++) {
        const el = document.getElementById('step-' + i);
        el.classList.remove('active', 'done');
        if (i < step) el.classList.add('done');
        if (i === step) el.classList.add('active');
    }
}

function simulateTracking(resData) {
    const statusText = document.getElementById('tracking-status');
    const driver = document.getElementById('driver-marker');
    const progressBar = document.getElementById('tracking-progress-bar');
    const resMarker = document.getElementById('restaurant-marker');

    // Set restaurant image
    if (resData?.image) {
        resMarker.innerHTML = `<img src="${resData.image}" alt="resto">`;
    }

    // Stage 1: Driver found
    setTimeout(() => {
        statusText.textContent = '✅ Driver ditemukan, menuju restoran...';
        driver.style.left = '46%';
        progressBar.style.width = '40%';
        setTrackingStep(2);
    }, 1200);

    // Stage 2: At restaurant
    setTimeout(() => {
        statusText.textContent = '🏪 Driver tiba di restoran, mengambil pesanan...';
        driver.style.left = '50%';
        progressBar.style.width = '48%';
        resMarker.style.border = '2px solid var(--primary-color)';
        resMarker.style.boxShadow = '0 0 0 6px var(--primary-glow)';
        setTrackingStep(3);
    }, 4500);

    // Stage 3: On the way
    setTimeout(() => {
        statusText.textContent = '🛵 Driver sedang menuju lokasimu, sebentar lagi!';
        resMarker.style.border = '';
        resMarker.style.boxShadow = '';
        driver.style.left = '82%';
        progressBar.style.width = '78%';
    }, 8000);

    // Stage 4: Arrived
    setTimeout(() => {
        driver.style.left = '90%';
        progressBar.style.width = '90%';
        statusText.textContent = '🎉 Pesanan telah tiba! Selamat menikmati!';
        setTrackingStep(4);
        showToast('success', 'Pesanan Tiba! 🎉', 'Tok tok! Pesananmu sudah sampai. Selamat menikmati!');
        renderHistory();
        updateProfileStats();
    }, 12000);
}

// -------------------------------------------------------
// ORDER HISTORY
// -------------------------------------------------------
function renderHistory() {
    if (orderHistory.length === 0) {
        historyList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <p>Belum ada riwayat pesanan</p>
                <p class="empty-sub">Yuk, pesan makanan favoritmu sekarang!</p>
            </div>
        `;
        return;
    }

    historyList.innerHTML = orderHistory.map(order => `
        <div class="history-card">
            <div class="history-card-header">
                ${order.restaurantImage ? `<img src="${order.restaurantImage}" alt="${order.restaurant}">` : ''}
                <div class="history-card-info">
                    <p class="history-resto-name">${order.restaurant}</p>
                    <div class="history-meta">
                        <span>${order.id}</span>
                        <span>•</span>
                        <span>${order.time}</span>
                    </div>
                </div>
                <div class="history-status-badge">Selesai ✓</div>
            </div>
            <div class="history-card-body">
                ${order.items.map(i => `${i.qty}× ${i.name}`).join(' &nbsp;·&nbsp; ')}
            </div>
            <div class="history-card-footer">
                <p class="history-total">${order.total}</p>
                <button class="history-reorder-btn" onclick="reorder('${order.restaurant}')">🔄 Pesan Lagi</button>
            </div>
        </div>
    `).join('');
}

function reorder(restaurantName) {
    const res = mockRestaurants.find(r => r.name === restaurantName);
    if (res) openRestaurant(res);
}

// -------------------------------------------------------
// PROFILE
// -------------------------------------------------------
function updateProfileStats() {
    const el = document.getElementById('profile-order-count');
    if (el) el.textContent = orderHistory.length;
}

// -------------------------------------------------------
// ADDRESS MODAL
// -------------------------------------------------------
function openAddressModal() {
    addressModal.style.display = 'block';
    setTimeout(() => addressModal.classList.add('active'), 10);
    overlay.classList.add('active');
}

function closeAddressModal() {
    addressModal.classList.remove('active');
    overlay.classList.remove('active');
    setTimeout(() => { addressModal.style.display = 'none'; }, 350);
}

function updateLocation(label, detail) {
    currentLocationSpan.textContent = detail;
    document.querySelectorAll('.address-item').forEach(item => {
        const itemLabel = item.querySelector('.address-label')?.textContent.trim();
        item.classList.toggle('active', itemLabel === label);
    });
    setTimeout(closeAddressModal, 300);
    showToast('success', 'Alamat Diperbarui', `Dikirim ke: ${detail}`);
}

// -------------------------------------------------------
// TOAST NOTIFICATION
// -------------------------------------------------------
function showToast(type = 'success', title = '', message = '') {
    const container = document.getElementById('toast-container');
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || '📢'}</div>
        <div class="toast-text">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-msg">${message}</div>` : ''}
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 350);
    }, 3000);
}

// -------------------------------------------------------
// GENERIC / COMPAT
// -------------------------------------------------------
function closeModal() { /* kept for compatibility */ }
