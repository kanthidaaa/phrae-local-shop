// ==================================
// ข้อมูลสินค้า
// ==================================

const products = [
    {
        id: 1,
        name: "เสื้อหม้อห้อมพื้นเมือง",
        category: "ผ้าหม้อห้อม",
        price: 350,
        image: "https://inwfile.com/s-cy/scukfa.png",
        description: "เสื้อผ้าหม้อห้อมสไตล์พื้นเมือง สะท้อนเอกลักษณ์ของเมืองแพร่ เหมาะสำหรับสวมใส่ในชีวิตประจำวัน"
    },
    {
        id: 2,
        name: "กระเป๋าผ้าหม้อห้อม",
        category: "ผ้าหม้อห้อม",
        price: 250,
        image: "https://filebroker-cdn.lazada.co.th/kf/Sc49f5f418567454fa29a951e73f0f7d8H.jpg",
        description: "กระเป๋าผ้าดีไซน์เรียบง่าย ใช้งานสะดวก เหมาะสำหรับพกพาและเป็นของฝาก"
    },
    {
        id: 3,
        name: "กล่องไม้สัก",
        category: "ผลิตภัณฑ์ไม้สัก",
        price: 450,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3aUqmm85SKgak-J3s5MY6vCVxBQtn5lVlbnsAr8G9KQ&s=10",
        description: "ผลิตภัณฑ์งานไม้สำหรับจัดเก็บสิ่งของ ตกแต่งบ้าน และมอบเป็นของขวัญ"
    },
    {
        id: 4,
        name: "ผ้าพันคอพื้นเมือง",
        category: "ผ้าหม้อห้อม",
        price: 290,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWhYnc2jR-F9lbxX4SkgBbkMgIY3ko7YOhrphh9xN7Vw&s=10",
        description: "ผ้าพันคอสีสวย เหมาะสำหรับใช้เป็นเครื่องแต่งกายและของฝาก"
    },
    {
        id: 5,
        name: "ของตกแต่งไม้",
        category: "ผลิตภัณฑ์ไม้สัก",
        price: 390,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNFZ6Ji49Ubi6N-25_7tJs4eOf2yIWhP0L0tFJ968uYQ&s=10",
        description: "ของตกแต่งบ้านจากงานหัตถกรรมไม้ เพิ่มความอบอุ่นให้กับพื้นที่ภายในบ้าน"
    },
    {
        id: 6,
        name: "ของฝากเมืองแพร่",
        category: "ของฝากเมืองแพร่",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGO6wFeH_CbZYbBeKB3dPLMemlHFNafT8kyY3Gw7PZXQ&s=10",
        description: "ของฝากสำหรับมอบให้คนพิเศษ เหมาะสำหรับเป็นของที่ระลึกจากเมืองแพร่"
    }
];

// ==================================
// จัดการตะกร้าสินค้า
// ==================================

function getCart() {
    return JSON.parse(localStorage.getItem("phraeCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("phraeCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = total;
    }
}

function addToCart(id, quantity = 1) {
    const cart = getCart();
    const found = cart.find(item => item.id === id);

    if (found) {
        found.quantity += quantity;
    } else {
        cart.push({ id, quantity });
    }

    saveCart(cart);
    alert("เพิ่มสินค้าลงตะกร้าเรียบร้อยแล้ว");
}

// ==================================
// แสดงการ์ดสินค้า
// ==================================

function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.src='https://placehold.co/600x400?text=Product+Image'">

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="price">฿${product.price.toLocaleString("th-TH")}</p>

                <a class="product-btn" href="detail.html?id=${product.id}">
                    ดูรายละเอียด
                </a>
            </div>
        </div>
    `;
}

// ==================================
// หน้าแรก
// ==================================

function showFeaturedProducts() {
    const area = document.getElementById("featured-products");

    if (!area) return;

    area.innerHTML = products.slice(0, 3)
        .map(createProductCard).join("");
}

// ==================================
// หน้าสินค้าทั้งหมด
// ==================================

function showAllProducts() {
    const area = document.getElementById("all-products");
    const search = document.getElementById("search-input");
    const filter = document.getElementById("category-filter");

    if (!area) return;

    function render() {
        const keyword = search.value.toLowerCase();
        const category = filter.value;

        const result = products.filter(product => {
            const matchName = product.name.toLowerCase().includes(keyword);
            const matchCategory =
                category === "ทั้งหมด" || product.category === category;

            return matchName && matchCategory;
        });

        if (result.length === 0) {
            area.innerHTML = `<p class="empty-cart">ไม่พบสินค้าที่ค้นหา</p>`;
            return;
        }

        area.innerHTML = result.map(createProductCard).join("");
    }

    search.addEventListener("input", render);
    filter.addEventListener("change", render);

    render();
}

// ==================================
// หน้ารายละเอียดสินค้า
// ==================================

function showProductDetail() {
    const area = document.getElementById("product-detail");

    if (!area) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const product = products.find(item => item.id === id);

    if (!product) {
        area.innerHTML = `<div class="empty-cart">
            ไม่พบสินค้า <br><br>
            <a class="btn" href="products.html">กลับไปเลือกสินค้า</a>
        </div>`;
        return;
    }

    area.innerHTML = `
        <img src="${product.image}" alt="${product.name}"
             onerror="this.src='https://placehold.co/600x400?text=Product+Image'">

        <div class="detail-info">
            <span class="product-category">${product.category}</span>
            <h1>${product.name}</h1>
            <div class="price">฿${product.price.toLocaleString("th-TH")}</div>
            <p>${product.description}</p>

            <label for="quantity">จำนวนสินค้า</label><br>
            <input class="quantity-input" type="number"
                   id="quantity" value="1" min="1" max="99">

            <br>
            <button class="btn" id="add-detail-cart">
                เพิ่มลงตะกร้า 🛒
            </button>
        </div>
    `;

    document.getElementById("add-detail-cart").addEventListener("click", () => {
        const quantity = Math.max(
            1,
            Math.min(99, Number(document.getElementById("quantity").value) || 1)
        );

        addToCart(product.id, quantity);
    });
}

// ==================================
// หน้าตะกร้าสินค้า
// ==================================

function showCart() {
    const area = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");

    if (!area || !summary) return;

    const cart = getCart();

    if (cart.length === 0) {
        area.innerHTML = `
            <div class="empty-cart">
                <h2>ยังไม่มีสินค้าในตะกร้า 🛒</h2>
                <p>เลือกสินค้าที่คุณชื่นชอบได้เลย</p><br>
                <a class="btn" href="products.html">เลือกซื้อสินค้า</a>
            </div>
        `;

        summary.innerHTML = "";
        return;
    }

    let total = 0;

    area.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const subtotal = product.price * item.quantity;
        total += subtotal;

        return `
            <div class="cart-row">
                <img src="${product.image}" alt="${product.name}"
                     onerror="this.src='https://placehold.co/200x150?text=Product'">

                <div>
                    <h3>${product.name}</h3>
                    <p>ราคา ฿${product.price.toLocaleString("th-TH")}</p>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                </div>

                <button class="remove-btn"
                        onclick="removeFromCart(${product.id})">
                    ลบ
                </button>
            </div>
        `;
    }).join("");

    summary.innerHTML = `
        <h2>ยอดรวมทั้งหมด: ฿${total.toLocaleString("th-TH")}</h2>
        <button class="btn" onclick="checkout()">ยืนยันรายการสินค้า</button>
    `;
}

function changeQuantity(id, change) {
    const cart = getCart();
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart(cart);
    showCart();
}

function removeFromCart(id) {
    const cart = getCart().filter(item => item.id !== id);

    saveCart(cart);
    showCart();
}

function checkout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("ไม่มีสินค้าในตะกร้า");
        return;
    }

    const name = prompt("กรุณากรอกชื่อผู้สั่งซื้อ");

    if (!name || !name.trim()) {
        alert("กรุณากรอกชื่อก่อนยืนยันรายการ");
        return;
    }

    alert(
        "ขอบคุณคุณ " + name.trim() +
        " ที่เลือกซื้อสินค้าจาก PHRAE LOCAL SHOP"
    );

    localStorage.removeItem("phraeCart");
    updateCartCount();
    showCart();
}

// ==================================
// เริ่มต้นทำงาน
// ==================================

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    showFeaturedProducts();
    showAllProducts();
    showProductDetail();
    showCart();
});