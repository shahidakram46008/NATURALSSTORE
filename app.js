// -------------------------------------------------------------
// MUSTAFA STORE - FRONTEND APP ENGINE V2 (PURE ENGLISH & ADMIN)
// -------------------------------------------------------------

// 1. PRODUCT CATALOG DATABASE (Pure English)
const DEFAULT_PRODUCTS = [
    {
        id: "cow-ghee",
        title: "Pure Cow Desi Ghee",
        vendor: "MUSTAFA STORE",
        category: "ghee",
        image: "assets/images/ghee.jpg",
        rating: 5,
        reviewsCount: 124,
        description: "100% pure and aromatic Cow Desi Ghee prepared traditional style. Free of artificial preservatives, additives, or chemicals. Loaded with nutrients and healthy fats that support brain health, digestion, and physical strength.",
        badge: "Best Seller",
        organic: true,
        variants: [
            { name: "500 Grams", price: 1750, originalPrice: 1950 },
            { name: "1 Kilogram", price: 3500, originalPrice: 3900 },
            { name: "2 Kilograms", price: 6900, originalPrice: 7800 },
            { name: "3 Kilograms", price: 10300, originalPrice: 11700 }
        ]
    },
    {
        id: "buffalo-ghee",
        title: "Pure Buffalo Desi Ghee",
        vendor: "MUSTAFA STORE",
        category: "ghee",
        image: "assets/images/ghee.jpg",
        rating: 5,
        reviewsCount: 86,
        description: "Granular, aromatic Buffalo Desi Ghee churned traditionally from rich cream. Sourced ethically from local dairy farms, delivering traditional taste, purity, and robust daily nutrition.",
        badge: "Premium Quality",
        organic: true,
        variants: [
            { name: "500 Grams", price: 1750, originalPrice: 1950 },
            { name: "1 Kilogram", price: 3500, originalPrice: 3900 }
        ]
    },
    {
        id: "shilajit",
        title: "Pure Himalayan Shilajit",
        vendor: "MUSTAFA STORE",
        category: "supplements",
        image: "assets/images/shilajit.jpg",
        rating: 5,
        reviewsCount: 219,
        description: "100% authentic, high-altitude Himalayan Shilajit resin. Extracted and purified safely. Contains over 85 trace minerals and rich fulvic acid, supporting cellular regeneration, stamina, joint health, and daily energy levels.",
        badge: "Rare Sourcing",
        organic: true,
        variants: [
            { name: "12 Grams", price: 1350, originalPrice: 1600 },
            { name: "25 Grams", price: 2499, originalPrice: 3000 },
            { name: "50 Grams", price: 4550, originalPrice: 5600 }
        ]
    },
    {
        id: "wild-honey",
        title: "Wild Berry Honey - Small Bee",
        vendor: "MUSTAFA STORE",
        category: "honey",
        image: "assets/images/honey.jpg",
        rating: 5,
        reviewsCount: 148,
        description: "Rare honey harvested from wild berry (Sidr) blossoms by small bees. Unheated, raw-filtered, and unprocessed, packing natural enzymes, antioxidants, and soothing immunity benefits.",
        badge: "Special Harvest",
        organic: true,
        variants: [
            { name: "500 Grams", price: 1850, originalPrice: 2200 },
            { name: "1 Kilogram", price: 3600, originalPrice: 4200 }
        ]
    },
    {
        id: "acacia-honey",
        title: "Pure Acacia Honey",
        vendor: "MUSTAFA STORE",
        category: "honey",
        image: "assets/images/honey.jpg",
        rating: 4.8,
        reviewsCount: 65,
        description: "Light, clear, and mildly sweet Acacia Honey. Slow to crystallize, it is a favored natural sweetener for weight management, general dietary replacements, and gut health support.",
        badge: "Light Flavor",
        organic: true,
        variants: [
            { name: "500 Grams", price: 1200, originalPrice: 1400 },
            { name: "1 Kilogram", price: 2400, originalPrice: 2800 }
        ]
    },
    {
        id: "nuts-honey",
        title: "Gold Nuts Saffron Honey",
        vendor: "MUSTAFA STORE",
        category: "honey",
        image: "assets/images/honey.jpg",
        rating: 5,
        reviewsCount: 94,
        description: "Premium blend of raw Sidr Honey infused with finest grade Iranian Saffron and packed with almonds, cashews, walnuts, and pistachios. A powerful organic energy source.",
        badge: "Superfood",
        organic: true,
        variants: [
            { name: "500 Grams", price: 3350, originalPrice: 4000 }
        ]
    },
    {
        id: "mabroom-dates",
        title: "Premium Mabroom Dates",
        vendor: "MUSTAFA STORE",
        category: "dates",
        image: "assets/images/dates.jpg",
        rating: 5,
        reviewsCount: 112,
        description: "Soft, chewy, premium quality Mabroom dates imported from Saudi Arabia. Naturally rich in iron, fiber, and organic sugars. An ideal pre-workout energy snack or nutritious gift.",
        badge: "Saudi Import",
        organic: true,
        variants: [
            { name: "500 Grams", price: 2500, originalPrice: 2800 }
        ]
    },
    {
        id: "ajwa-dates",
        title: "A-Grade Ajwa Dates",
        vendor: "MUSTAFA STORE",
        category: "dates",
        image: "assets/images/dates.jpg",
        rating: 5,
        reviewsCount: 180,
        description: "Selected Grade-A Ajwa Dates sourced directly from farms in Madinah. Distinctly dark, chewy, and highly nutritious. Prized historically for heart health, immunity, and digestive support.",
        badge: "Madinah Select",
        organic: true,
        variants: [
            { name: "500 Grams", price: 2650, originalPrice: 3000 }
        ]
    },
    {
        id: "pain-oil",
        title: "Pain Away Rapid Relief Oil",
        vendor: "MUSTAFA STORE",
        category: "supplements",
        image: "assets/images/hero_bg.jpg",
        rating: 4.9,
        reviewsCount: 78,
        description: "A fast-acting massaged remedy blending mint extracts, sesame oil, and organic herbs. Formulated to soothe muscle sprains, joint inflammation, arthritis discomfort, and stiffness.",
        badge: "Fast Relief",
        organic: true,
        variants: [
            { name: "50 Milliliters", price: 1850, originalPrice: 2200 }
        ]
    },
    {
        id: "moringa-tabs",
        title: "Organic Moringa Tablets",
        vendor: "MUSTAFA STORE",
        category: "supplements",
        image: "assets/images/hero_bg.jpg",
        rating: 4.8,
        reviewsCount: 57,
        description: "100% pure organic Moringa Oleifera leaf powder compressed into easy tablets. A powerhouse superfood supplying vitamins, amino acids, antioxidants, and weight-management support.",
        badge: "Immunity Booster",
        organic: true,
        variants: [
            { name: "120 Tablets Jar", price: 1200, originalPrice: 1500 }
        ]
    }
];

// Configuration Defaults
const WHATSAPP_NUMBER = "923074958837";
const FREE_SHIPPING_LIMIT = 5000;
const STANDARD_SHIPPING_FEE = 200;

// Demo accounts database
const USER_ROLES = {
    "admin@mustafastore.com": { password: "admin123", role: "Super Admin" },
    "manager@mustafastore.com": { password: "manager123", role: "Manager" }
};

// Initial Seeding Data for Mock Orders Database
const INITIAL_ORDERS = [
    { id: "NS-9041", customer: "Amir Sohail", date: "2026-07-01", items: "Super Immunity Bundle x1", total: 5499, status: "Delivered" },
    { id: "NS-9042", customer: "Dr. Ayesha", date: "2026-07-03", items: "Pure Cow Desi Ghee (1 Kilogram) x1", total: 3500, status: "Delivered" },
    { id: "NS-9043", customer: "Farhan Ali", date: "2026-07-05", items: "Pure Buffalo Desi Ghee (500 Grams) x1", total: 1750, status: "Returned" },
    { id: "NS-9044", customer: "Kamran Shah", date: "2026-07-06", items: "Premium Mabroom Dates (500 Grams) x2", total: 5000, status: "Delivered" },
    { id: "NS-9045", customer: "Zainab Rashid", date: "2026-07-08", items: "A-Grade Ajwa Dates (500 Grams) x1", total: 2850, status: "Delivered" },
    { id: "NS-9046", customer: "M. Bilal", date: "2026-07-10", items: "Pure Himalayan Shilajit (25 Grams) x1", total: 2499, status: "Delivered" },
    { id: "NS-9047", customer: "Yasir Arafat", date: "2026-07-11", items: "Gold Nuts Saffron Honey (500 Grams) x1", total: 3350, status: "Shipped" },
    { id: "NS-9048", customer: "Sana Malik", date: "2026-07-12", items: "Pure Himalayan Shilajit (12 Grams) x1", total: 1550, status: "Pending" },
    { id: "NS-9049", customer: "Usman Ghani", date: "2026-07-13", items: "Pain Away Rapid Relief Oil (50 Milliliters) x1", total: 2050, status: "Pending" }
];

// STATE VARIABLES
let products = [];
let cart = [];
let wishlist = [];
let orders = [];
let currentUser = null;
let currentTarget = 1500000; // Rs. 1.5 Million Default

// Startup Seeder & LocalStorage Loader
function init() {
    // Products Seeder
    const savedProducts = localStorage.getItem("ms_products");
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        products = DEFAULT_PRODUCTS;
        localStorage.setItem("ms_products", JSON.stringify(products));
    }

    // Cart/Wishlist
    const savedCart = localStorage.getItem("ms_cart");
    const savedWishlist = localStorage.getItem("ms_wishlist");
    if (savedCart) cart = JSON.parse(savedCart);
    if (savedWishlist) wishlist = JSON.parse(savedWishlist);

    // Orders Seeder
    const savedOrders = localStorage.getItem("ms_orders");
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    } else {
        orders = INITIAL_ORDERS;
        localStorage.setItem("ms_orders", JSON.stringify(orders));
    }

    // Monthly Target
    const savedTarget = localStorage.getItem("ms_target");
    if (savedTarget) currentTarget = parseInt(savedTarget);

    // Check user session
    const savedUser = sessionStorage.getItem("ms_user");
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }

    renderProducts("all");
    updateCartUI();
    setupEventListeners();
    startCountdown();
}

// 3. RENDER PRODUCTS TO GRID
function renderProducts(filterCategory = "all", searchQuery = "") {
    const grid = document.getElementById("products-container");
    if (!grid) return;
    grid.innerHTML = "";
    
    let filtered = products;
    if (filterCategory !== "all") {
        filtered = filtered.filter(p => p.category === filterCategory);
    }
    
    if (searchQuery) {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
    }
    
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-products-msg" style="width: 100%; text-align: center; padding: 40px 0; color: var(--text-muted);">No products found matching your search.</div>`;
        return;
    }
    
    filtered.forEach(p => {
        let variantsHTML = "";
        if (p.variants.length > 0) {
            variantsHTML = `<select class="variant-select" id="select-${p.id}" onchange="updateCardPrice('${p.id}')">`;
            p.variants.forEach((v, idx) => {
                variantsHTML += `<option value="${idx}">${v.name} - Rs. ${v.price}</option>`;
            });
            variantsHTML += `</select>`;
        }
        
        const isWishlisted = wishlist.includes(p.id);
        const heartColor = isWishlisted ? "#E95144" : "currentColor";
        const heartFill = isWishlisted ? "#E95144" : "none";
        
        const card = document.createElement("div");
        card.className = "product-card animate-fade-in";
        card.setAttribute("data-id", p.id);
        
        card.innerHTML = `
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
            ${p.organic ? `<span class="product-badge organic">Organic</span>` : ""}
            <div class="product-img-wrapper" onclick="openQuickView('${p.id}')" style="cursor:pointer;">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
                <div class="product-actions-overlay">
                    <button class="circle-btn" onclick="event.stopPropagation(); toggleWishlist('${p.id}')" title="Wishlist">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${heartFill}" stroke="${heartColor}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button class="circle-btn" onclick="event.stopPropagation(); openQuickView('${p.id}')" title="Quick View">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    </button>
                </div>
            </div>
            
            <div class="product-info">
                <span class="product-vendor">${p.vendor}</span>
                <h3 class="product-title" onclick="openQuickView('${p.id}')" style="cursor:pointer;">${p.title}</h3>
                
                <div class="product-stars">
                    ${getStarsHTML(p.rating)} <span>(${p.reviewsCount} reviews)</span>
                </div>
                
                <div class="product-variants">
                    ${variantsHTML}
                </div>
                
                <div class="product-meta-bottom">
                    <span class="product-price" id="price-${p.id}">
                        Rs. ${p.variants[0].price}
                        ${p.variants[0].originalPrice ? `<span class="old-price">Rs. ${p.variants[0].originalPrice}</span>` : ""}
                    </span>
                    <button class="add-cart-btn" onclick="handleAddToCartClick('${p.id}')">Add to Cart</button>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function getStarsHTML(rating) {
    let stars = "";
    const full = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
        stars += i < full ? "â˜…" : "â˜†";
    }
    return stars;
}

window.updateCardPrice = function(productId) {
    const product = products.find(p => p.id === productId);
    const select = document.getElementById(`select-${productId}`);
    const priceText = document.getElementById(`price-${productId}`);
    
    if (!product || !select || !priceText) return;
    
    const variant = product.variants[select.value];
    priceText.innerHTML = `
        Rs. ${variant.price}
        ${variant.originalPrice ? `<span class="old-price">Rs. ${variant.originalPrice}</span>` : ""}
    `;
};

window.handleAddToCartClick = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const select = document.getElementById(`select-${productId}`);
    const variantIdx = select ? parseInt(select.value) : 0;
    const variant = product.variants[variantIdx];
    
    addToCart(product.id, product.title, variant.name, variant.price, product.image, 1);
};

// 4. CART & WISHLIST UI LOGIC
function addToCart(id, title, variantName, price, image, qty = 1) {
    const existing = cart.find(item => item.id === id && item.variant === variantName);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            id: id,
            title: title,
            variant: variantName,
            price: price,
            image: image,
            quantity: qty
        });
    }
    saveState();
    updateCartUI();
    openCartDrawer();
}

function updateCartUI() {
    const countBadge = document.getElementById("cart-count");
    const itemList = document.getElementById("cart-items-list");
    const subtotalText = document.getElementById("cart-subtotal");
    const shippingText = document.getElementById("cart-shipping");
    const grandtotalText = document.getElementById("cart-grandtotal");
    
    const fillBar = document.getElementById("shipping-progress-fill");
    const progressText = document.getElementById("shipping-progress-text");
    
    if (!countBadge || !itemList) return;
    
    let totalItems = 0;
    let subtotal = 0;
    
    itemList.innerHTML = "";
    
    if (cart.length === 0) {
        itemList.innerHTML = `<div class="empty-cart-msg">Your shopping cart is currently empty!</div>`;
        countBadge.innerText = "0";
        if (subtotalText) subtotalText.innerText = "Rs. 0";
        if (shippingText) shippingText.innerText = "Rs. 0";
        if (grandtotalText) grandtotalText.innerText = "Rs. 0";
        if (fillBar) fillBar.style.width = "0%";
        if (progressText) progressText.innerHTML = "Add <strong>Rs. 5,000</strong> to qualify for FREE shipping!";
        return;
    }
    
    cart.forEach((item, index) => {
        totalItems += item.quantity;
        subtotal += item.price * item.quantity;
        
        const card = document.createElement("div");
        card.className = "cart-item";
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-variant">${item.variant}</div>
                <div class="cart-item-bottom">
                    <div class="quantity-selector">
                        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    </div>
                    <span class="cart-item-price">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
                    <button class="delete-item" onclick="removeCartItem(${index})">Remove</button>
                </div>
            </div>
        `;
        itemList.appendChild(card);
    });
    
    countBadge.innerText = totalItems;
    
    let shippingFee = subtotal >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING_FEE;
    let grandTotal = subtotal + shippingFee;
    
    if (subtotalText) subtotalText.innerText = `Rs. ${subtotal.toLocaleString()}`;
    if (shippingText) shippingText.innerText = shippingFee === 0 ? "FREE" : `Rs. ${shippingFee.toLocaleString()}`;
    if (grandtotalText) grandtotalText.innerText = `Rs. ${grandTotal.toLocaleString()}`;
    
    const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_LIMIT) * 100);
    if (fillBar) fillBar.style.width = `${progressPercent}%`;
    
    if (progressText) {
        if (subtotal >= FREE_SHIPPING_LIMIT) {
            progressText.innerHTML = `ðŸŽ‰ Congratulations! Your order qualifies for <strong>FREE Shipping</strong>.`;
        } else {
            const diff = FREE_SHIPPING_LIMIT - subtotal;
            progressText.innerHTML = `Add <strong>Rs. ${diff.toLocaleString()}</strong> more to unlock <strong>FREE Shipping</strong>.`;
        }
    }
}

window.changeQty = function(index, change) {
    if (index < 0 || index >= cart.length) return;
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveState();
    updateCartUI();
};

window.removeCartItem = function(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    saveState();
    updateCartUI();
};

window.toggleWishlist = function(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx !== -1) {
        wishlist.splice(idx, 1);
    } else {
        wishlist.push(productId);
    }
    saveState();
    const countBadge = document.getElementById("wishlist-count");
    if (countBadge) countBadge.innerText = wishlist.length;
    
    const activeFilter = document.querySelector(".filter-btn.active")?.getAttribute("data-filter") || "all";
    renderProducts(activeFilter);
};

function saveState() {
    localStorage.setItem("ms_cart", JSON.stringify(cart));
    localStorage.setItem("ms_wishlist", JSON.stringify(wishlist));
}

// 5. DRAWER AND MODAL TOGGLES
function openCartDrawer() {
    document.getElementById("cart-drawer")?.classList.add("active");
    document.getElementById("cart-overlay")?.classList.add("active");
}

function closeCartDrawer() {
    document.getElementById("cart-drawer")?.classList.remove("active");
    document.getElementById("cart-overlay")?.classList.remove("active");
}

function renderCheckoutSummary() {
    const container = document.getElementById("checkout-items-summary");
    const subtotalText = document.getElementById("checkout-subtotal");
    const shippingText = document.getElementById("checkout-shipping");
    const grandtotalText = document.getElementById("checkout-grandtotal");
    
    if (!container) return;
    container.innerHTML = "";
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const row = document.createElement("div");
        row.className = "summary-item";
        row.innerHTML = `
            <span class="summary-item-name">${item.title} (${item.variant}) x${item.quantity}</span>
            <span class="summary-item-price">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
        `;
        container.appendChild(row);
    });
    
    let shippingFee = subtotal >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING_FEE;
    let grandTotal = subtotal + shippingFee;
    
    if (subtotalText) subtotalText.innerText = `Rs. ${subtotal.toLocaleString()}`;
    if (shippingText) shippingText.innerText = shippingFee === 0 ? "FREE" : `Rs. ${shippingFee.toLocaleString()}`;
    if (grandtotalText) grandtotalText.innerText = `Rs. ${grandTotal.toLocaleString()}`;
}

// WhatsApp Checkout Form
function setupCheckoutForm() {
    const form = document.getElementById("order-form");
    if (!form) return;
    
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const name = document.getElementById("cust-name").value.trim();
        const phone = document.getElementById("cust-phone").value.trim();
        const address = document.getElementById("cust-address").value.trim();
        const city = document.getElementById("cust-city").value.trim();
        
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        
        // Build whatsapp message
        let text = `*New Order Placed - MUSTAFA STORE* ðŸŒ¿\n`;
        text += `------------------------------------------------\n`;
        text += `*Customer Name:* ${name}\n`;
        text += `*Phone/WhatsApp:* ${phone}\n`;
        text += `*City:* ${city}\n`;
        text += `*Shipping Address:* ${address}\n\n`;
        text += `*Order Items:*\n`;
        
        let subtotal = 0;
        let itemsSummaryArr = [];
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            text += `${index + 1}. _${item.title}_ (${item.variant}) \n   Qty: ${item.quantity} x Rs. ${item.price.toLocaleString()} = Rs. ${itemTotal.toLocaleString()}\n`;
            itemsSummaryArr.push(`${item.title} (${item.variant}) x${item.quantity}`);
        });
        
        let shippingFee = subtotal >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING_FEE;
        let grandTotal = subtotal + shippingFee;
        
        text += `\n------------------------------------------------\n`;
        text += `*Subtotal:* Rs. ${subtotal.toLocaleString()}\n`;
        text += `*Shipping Fee:* ${shippingFee === 0 ? "FREE" : "Rs. " + shippingFee.toLocaleString()}\n`;
        text += `*Grand Total Invoice:* *Rs. ${grandTotal.toLocaleString()}*\n`;
        text += `*Payment Method:* Cash on Delivery (COD)\n`;
        text += `------------------------------------------------\n`;
        text += `Please confirm my order and dispatch it soon. Thank you!`;
        
        // Create Mock Order entry for admin dashboard database!
        const randomIdNum = Math.floor(1000 + Math.random() * 9000);
        const newOrder = {
            id: `NS-${randomIdNum}`,
            customer: name,
            date: new Date().toISOString().split('T')[0],
            items: itemsSummaryArr.join(', '),
            total: grandTotal,
            status: "Pending" // Starts as Pending
        };
        
        orders.push(newOrder);
        localStorage.setItem("ms_orders", JSON.stringify(orders));
        
        const encodedText = encodeURIComponent(text);
        const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
        
        window.open(waURL, "_blank");
        
        // Reset Cart
        cart = [];
        saveState();
        updateCartUI();
        
        document.getElementById("checkout-modal")?.classList.remove("active");
        
        // Recalculate dashboard statistics if dashboard is open
        if (currentUser) {
            calculateDashboardStats();
            renderOrdersTable();
        }
        
        alert("Thank you! Your order details have been generated and sent to WhatsApp. Continue chat to confirm shipping!");
    });
}

// 6. QUICK VIEW
window.openQuickView = function(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById("quickview-modal");
    const container = document.getElementById("quickview-details");
    
    if (!product || !modal || !container) return;
    
    let variantsHTML = "";
    if (product.variants.length > 0) {
        variantsHTML = `<select class="variant-select" id="qv-select-${product.id}" onchange="updateQvPrice('${product.id}')" style="margin-bottom: 20px;">`;
        product.variants.forEach((v, idx) => {
            variantsHTML += `<option value="${idx}">${v.name} - Rs. ${v.price}</option>`;
        });
        variantsHTML += `</select>`;
    }
    
    container.innerHTML = `
        <div class="qv-img-side">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="qv-details-side">
            <span class="product-vendor">${product.vendor}</span>
            <h2 class="qv-title">${product.title}</h2>
            <div class="product-stars" style="margin-bottom:15px;">
                ${getStarsHTML(product.rating)} <span>(${product.reviewsCount} reviews)</span>
            </div>
            
            <span class="product-price" id="qv-price-${product.id}" style="font-size:1.6rem; display:block; margin-bottom:15px;">
                Rs. ${product.variants[0].price}
                ${product.variants[0].originalPrice ? `<span class="old-price">Rs. ${product.variants[0].originalPrice}</span>` : ""}
            </span>
            
            <p class="qv-desc">${product.description}</p>
            
            ${variantsHTML}
            
            <div class="qv-qty-add-row">
                <div class="quantity-selector">
                    <button class="qty-btn" onclick="changeQvQty(-1)">-</button>
                    <span class="qty-val" id="qv-qty-val">1</span>
                    <button class="qty-btn" onclick="changeQvQty(1)">+</button>
                </div>
                <button class="qv-add-btn" onclick="addQvToCart('${product.id}')">Add to Cart</button>
            </div>
        </div>
    `;
    
    modal.classList.add("active");
};

window.updateQvPrice = function(productId) {
    const product = products.find(p => p.id === productId);
    const select = document.getElementById(`qv-select-${productId}`);
    const priceText = document.getElementById(`qv-price-${productId}`);
    
    if (!product || !select || !priceText) return;
    
    const variant = product.variants[select.value];
    priceText.innerHTML = `
        Rs. ${variant.price}
        ${variant.originalPrice ? `<span class="old-price">Rs. ${variant.originalPrice}</span>` : ""}
    `;
};

let qvQuantity = 1;
window.changeQvQty = function(change) {
    qvQuantity += change;
    if (qvQuantity < 1) qvQuantity = 1;
    document.getElementById("qv-qty-val").innerText = qvQuantity;
};

window.addQvToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const select = document.getElementById(`qv-select-${productId}`);
    const variantIdx = select ? parseInt(select.value) : 0;
    const variant = product.variants[variantIdx];
    
    addToCart(product.id, product.title, variant.name, variant.price, product.image, qvQuantity);
    
    qvQuantity = 1;
    document.getElementById("quickview-modal")?.classList.remove("active");
};

// 7. MOCK PORTAL & AUTH ENGINE (NEW V2)
function handleLogin(email, password) {
    const user = USER_ROLES[email];
    if (user && user.password === password) {
        currentUser = { email: email, role: user.role };
        sessionStorage.setItem("ms_user", JSON.stringify(currentUser));
        
        document.getElementById("login-modal").classList.remove("active");
        showDashboard();
        alert(`Access Granted: Logged in as ${currentUser.role}`);
    } else {
        alert("Invalid authorization credentials! Please check inputs.");
    }
}

function showDashboard() {
    // Hide Store, show Dashboard
    document.getElementById("storefront-view").style.display = "none";
    document.getElementById("admin-dashboard-view").style.display = "block";
    
    // Set UI Role label
    const badge = document.getElementById("admin-user-badge");
    if (badge) badge.innerText = `ROLE: ${currentUser.role.toUpperCase()}`;
    
    // Manage P&L and Add Product Visibility
    const pnlCard = document.getElementById("pnl-statement-card");
    const editTargetBtn = document.getElementById("btn-edit-target");
    const addProductCard = document.getElementById("add-product-admin-card");
    
    if (currentUser.role === "Super Admin") {
        if (pnlCard) pnlCard.style.display = "block";
        if (editTargetBtn) editTargetBtn.style.display = "inline-flex";
        if (addProductCard) addProductCard.style.display = "block";
    } else {
        // Manager restrictions
        if (pnlCard) pnlCard.style.display = "none";
        if (editTargetBtn) editTargetBtn.style.display = "none";
        if (addProductCard) addProductCard.style.display = "none";
    }
    
    // Calculate and populate
    calculateDashboardStats();
    renderOrdersTable();
}

function exitDashboard() {
    document.getElementById("admin-dashboard-view").style.display = "none";
    document.getElementById("storefront-view").style.display = "block";
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem("ms_user");
    exitDashboard();
    alert("Logged out successfully.");
}

// 8. DASHBOARD CALCULATOR ENGINE
function calculateDashboardStats() {
    let revenue = 0;
    let totalOrders = orders.length;
    let delivered = 0;
    let pending = 0;
    let returned = 0;
    
    orders.forEach(o => {
        if (o.status === "Delivered") {
            delivered++;
            revenue += o.total;
        } else if (o.status === "Shipped") {
            delivered++; // Shipped counts as delivered revenue
            revenue += o.total;
        } else if (o.status === "Pending") {
            pending++;
        } else if (o.status === "Returned") {
            returned++;
        }
    });
    
    // Render Stats
    document.getElementById("stat-revenue").innerText = `Rs. ${revenue.toLocaleString()}`;
    document.getElementById("stat-orders").innerText = totalOrders;
    document.getElementById("stat-delivered").innerText = delivered;
    document.getElementById("stat-pending").innerText = pending;
    document.getElementById("stat-returned").innerText = returned;
    
    // Profit and Loss calculations (Admin only)
    if (currentUser.role === "Super Admin") {
        const cogs = Math.round(revenue * 0.40); // COGS at 40%
        const shippingCosts = (delivered + returned) * RsToNum(STANDARD_SHIPPING_FEE); // shipping cost
        const grossOperatingProfit = revenue - cogs - shippingCosts;
        const fixedOverheads = 40000;
        const netProfit = grossOperatingProfit - fixedOverheads;
        
        document.getElementById("pnl-gross-revenue").innerText = `Rs. ${revenue.toLocaleString()}`;
        document.getElementById("pnl-cogs").innerText = `- Rs. ${cogs.toLocaleString()}`;
        document.getElementById("pnl-shipping").innerText = `- Rs. ${shippingCosts.toLocaleString()}`;
        document.getElementById("pnl-gross-profit").innerText = `Rs. ${grossOperatingProfit.toLocaleString()}`;
        
        const netText = document.getElementById("pnl-net-profit");
        if (netText) {
            netText.innerText = netProfit >= 0 ? `Rs. ${netProfit.toLocaleString()}` : `- Rs. ${Math.abs(netProfit).toLocaleString()}`;
            netText.style.color = netProfit >= 0 ? "var(--primary)" : "var(--accent)";
        }
    }
    
    // Target Goals calculations
    document.getElementById("target-monthly-goal").innerText = `Rs. ${currentTarget.toLocaleString()}`;
    const percentage = Math.round((revenue / currentTarget) * 100);
    document.getElementById("target-percentage").innerText = `${percentage}%`;
    
    const fillBar = document.getElementById("target-progress-fill");
    if (fillBar) fillBar.style.width = `${Math.min(100, percentage)}%`;
    
    const desc = document.getElementById("target-summary-status");
    if (desc) {
        if (percentage >= 100) {
            desc.innerText = `ðŸŽ‰ Target Achieved! Great job this month.`;
        } else {
            const diff = currentTarget - revenue;
            desc.innerText = `Rs. ${diff.toLocaleString()} remaining to hit target.`;
        }
    }
}

function RsToNum(val) {
    if (typeof val === 'number') return val;
    return parseInt(val.replace(/[^0-9]/g, '')) || 0;
}

// 9. ORDER MANAGER TABLE POPULATOR
function renderOrdersTable() {
    const tbody = document.getElementById("orders-table-rows");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    // Sort descending by order ID
    const sorted = [...orders].reverse();
    
    sorted.forEach((o) => {
        const row = document.createElement("tr");
        
        // Status classes for dropdown
        const statusClass = o.status.toLowerCase();
        
        row.innerHTML = `
            <td><strong>${o.id}</strong></td>
            <td>${o.customer}</td>
            <td>${o.date}</td>
            <td><span class="table-items-tooltip" title="${o.items}">${truncate(o.items, 30)}</span></td>
            <td><strong>Rs. ${o.total.toLocaleString()}</strong></td>
            <td>
                <select class="table-select table-select-status" onchange="changeOrderStatus('${o.id}', this.value)">
                    <option value="Pending" ${o.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="Shipped" ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
                    <option value="Delivered" ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Returned" ${o.status === "Returned" ? "selected" : ""}>Returned</option>
                </select>
            </td>
            <td>
                <button class="btn btn-secondary" onclick="deleteMockOrder('${o.id}')" style="padding: 4px 10px; font-size: 0.75rem; border-color: var(--accent); color: var(--accent); background: transparent;">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function truncate(str, max) {
    if (str.length <= max) return str;
    return str.substring(0, max) + "...";
}

window.changeOrderStatus = function(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        localStorage.setItem("ms_orders", JSON.stringify(orders));
        calculateDashboardStats();
        // Keep order in the same view without re-rendering row inputs focus
    }
};

window.deleteMockOrder = function(orderId) {
    if (!confirm(`Are you sure you want to delete order ${orderId}?`)) return;
    
    orders = orders.filter(o => o.id !== orderId);
    localStorage.setItem("ms_orders", JSON.stringify(orders));
    
    calculateDashboardStats();
    renderOrdersTable();
};

// Add Random Mock Order to Dashboard
function addRandomMockOrder() {
    const firstNames = ["Ahmed", "Zahid", "Sana", "Mariam", "Tariq", "Imran", "Nida", "Osama"];
    const lastNames = ["Khan", "Butt", "Iqbal", "Shah", "Rasheed", "Chaudhary", "Malik", "Sheikh"];
    
    const randomCustomer = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomVariant = randomProduct.variants[0];
    const qty = Math.floor(1 + Math.random() * 2);
    
    const shipping = (randomVariant.price * qty) >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING_FEE;
    const total = (randomVariant.price * qty) + shipping;
    
    const randomIdNum = Math.floor(1000 + Math.random() * 9000);
    
    const newOrder = {
        id: `NS-${randomIdNum}`,
        customer: randomCustomer,
        date: new Date().toISOString().split('T')[0],
        items: `${randomProduct.title} (${randomVariant.name}) x${qty}`,
        total: total,
        status: "Pending"
    };
    
    orders.push(newOrder);
    localStorage.setItem("ms_orders", JSON.stringify(orders));
    
    calculateDashboardStats();
    renderOrdersTable();
}

// 10. SETUP GENERAL EVENT LISTENERS
function setupEventListeners() {
    // Navigation bar filter handling
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            // Check if Admin Portal clicked
            if (this.id === "nav-admin-portal") {
                e.preventDefault();
                if (currentUser) {
                    showDashboard();
                } else {
                    document.getElementById("login-modal").classList.add("active");
                }
                return;
            }
            
            const category = this.getAttribute("data-category");
            if (category) {
                const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
                if (targetFilterBtn) {
                    targetFilterBtn.click();
                } else {
                    renderProducts(category);
                }
                navLinks.forEach(l => l.classList.remove("active"));
                this.classList.add("active");
            }
        });
    });
    
    // Logo Click returns to storefront
    document.getElementById("logo-refresh")?.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(`.filter-btn[data-filter="all"]`)?.click();
    });

    // Main shop filters
    const filters = document.querySelectorAll(".filter-btn");
    filters.forEach(btn => {
        btn.addEventListener("click", function() {
            filters.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            const filterVal = this.getAttribute("data-filter");
            renderProducts(filterVal);
        });
    });

    // Search Box Listener
    const searchInput = document.getElementById("product-search");
    const searchTrigger = document.getElementById("search-trigger");
    if (searchInput) {
        searchInput.addEventListener("input", function(e) {
            renderProducts("all", e.target.value);
        });
    }
    if (searchTrigger && searchInput) {
        searchTrigger.addEventListener("click", function() {
            renderProducts("all", searchInput.value);
        });
    }

    // Checkout modal triggers
    document.getElementById("checkout-btn")?.addEventListener("click", function() {
        closeCartDrawer();
        renderCheckoutSummary();
        document.getElementById("checkout-modal")?.classList.add("active");
    });
    document.getElementById("close-checkout-btn")?.addEventListener("click", function() {
        document.getElementById("checkout-modal")?.classList.remove("active");
    });

    // Login screen handlers
    document.getElementById("close-login-btn")?.addEventListener("click", function() {
        document.getElementById("login-modal").classList.remove("active");
    });
    
    document.getElementById("login-form")?.addEventListener("submit", function(e) {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        const pass = document.getElementById("login-password").value.trim();
        handleLogin(email, pass);
    });

    // Admin Dashboard top bar triggers
    document.getElementById("admin-btn-store")?.addEventListener("click", exitDashboard);
    document.getElementById("admin-btn-logout")?.addEventListener("click", logout);

    // Target Setting controllers
    document.getElementById("btn-edit-target")?.addEventListener("click", function() {
        document.getElementById("target-edit-panel").style.display = "block";
        document.getElementById("new-target-input").value = currentTarget;
    });

    document.getElementById("btn-target-cancel")?.addEventListener("click", function() {
        document.getElementById("target-edit-panel").style.display = "none";
    });

    document.getElementById("btn-target-save")?.addEventListener("click", function() {
        const val = parseInt(document.getElementById("new-target-input").value);
        if (val && val > 0) {
            currentTarget = val;
            localStorage.setItem("ms_target", currentTarget);
            calculateDashboardStats();
            document.getElementById("target-edit-panel").style.display = "none";
            alert("Monthly target updated successfully!");
        } else {
            alert("Please enter a valid target amount.");
        }
    });

    // Add Mock Order button listener
    document.getElementById("btn-add-mock-order")?.addEventListener("click", addRandomMockOrder);

    // Footer links
    const footCatLinks = document.querySelectorAll(".cat-link");
    footCatLinks.forEach(link => {
        link.addEventListener("click", function() {
            const filterVal = this.getAttribute("data-filter");
            const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${filterVal}"]`);
            if (targetFilterBtn) {
                targetFilterBtn.click();
            }
        });
    });

    // Promo buy button
    document.getElementById("buy-promo-btn")?.addEventListener("click", function() {
        addToCart("bundle-immunity", "Super Immunity Bundle", "Special Bundle Deal", 5499, "assets/images/honey.jpg", 1);
    });

    // Newsletter submits
    document.getElementById("newsletter-form")?.addEventListener("submit", function(e) {
        e.preventDefault();
        this.style.display = "none";
        document.getElementById("newsletter-success").style.display = "block";
    });

    // Cart drawer clicks
    document.getElementById("cart-drawer-toggle")?.addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-overlay")?.addEventListener("click", closeCartDrawer);
    document.getElementById("continue-shopping-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("close-quickview-btn")?.addEventListener("click", function() {
        document.getElementById("quickview-modal").classList.remove("active");
    });

    // Custom Product Uploader (FileReader & Submit Form)
    const imageInput = document.getElementById("prod-image");
    const previewContainer = document.getElementById("prod-image-preview-container");
    const previewImage = document.getElementById("prod-image-preview");
    let base64ImageString = "";

    if (imageInput) {
        imageInput.addEventListener("change", function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    base64ImageString = evt.target.result;
                    if (previewImage) previewImage.src = base64ImageString;
                    if (previewContainer) previewContainer.style.display = "block";
                };
                reader.readAsDataURL(file);
            }
        });
    }

    const addProductForm = document.getElementById("add-product-form");
    if (addProductForm) {
        addProductForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const title = document.getElementById("prod-title").value.trim();
            const category = document.getElementById("prod-category").value;
            const price = parseInt(document.getElementById("prod-price").value);
            const originalPrice = parseInt(document.getElementById("prod-original-price").value) || null;
            const badge = document.getElementById("prod-badge").value;
            const desc = document.getElementById("prod-desc").value.trim();
            
            if (!base64ImageString) {
                alert("Please upload a product image.");
                return;
            }
            
            const randomId = "custom-" + Math.floor(1000 + Math.random() * 9000);
            
            const newProduct = {
                id: randomId,
                title: title,
                vendor: "MUSTAFA STORE",
                category: category,
                image: base64ImageString,
                rating: 5,
                reviewsCount: 1,
                description: desc,
                badge: badge || null,
                organic: true,
                variants: [
                    { name: "Standard Pack", price: price, originalPrice: originalPrice }
                ]
            };
            
            products.push(newProduct);
            localStorage.setItem("ms_products", JSON.stringify(products));
            
            // Re-render
            const activeFilter = document.querySelector(".filter-btn.active")?.getAttribute("data-filter") || "all";
            renderProducts(activeFilter);
            
            // Reset form
            addProductForm.reset();
            base64ImageString = "";
            if (previewContainer) previewContainer.style.display = "none";
            if (previewImage) previewImage.src = "";
            
            alert("Success! Product has been successfully added to catalog.");
        });
    }

    setupCheckoutForm();
    setupScrollAnimations();
}

// 11. SPECIAL DEAL TIMER (COUNTDOWN)
function startCountdown() {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    
    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = end.getTime() - now;
        
        if (distance < 0) {
            clearInterval(timer);
            startCountdown();
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const dText = document.getElementById("days");
        const hText = document.getElementById("hours");
        const mText = document.getElementById("mins");
        const sText = document.getElementById("secs");
        
        if (dText) dText.innerText = String(days).padStart(2, "0");
        if (hText) hText.innerText = String(hours).padStart(2, "0");
        if (mText) mText.innerText = String(minutes).padStart(2, "0");
        if (sText) sText.innerText = String(seconds).padStart(2, "0");
        
    }, 1000);
}

// 12. SCROLL REVEAL ANIMATIONS
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.feature-card, .product-card, .promo-container, .story-container, .review-card, .newsletter-container'
    );
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    
    animatedElements.forEach(el => {
        el.classList.add('animate-reveal');
        observer.observe(el);
    });
}

// Inline CSS for reveal animations
const styleSheet = document.createElement("style");
styleSheet.innerText = `
.animate-reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.animate-reveal.animate-active {
    opacity: 1;
    transform: translateY(0);
}
`;
document.head.appendChild(styleSheet);

// Execute App Engine
window.addEventListener("DOMContentLoaded", init);

