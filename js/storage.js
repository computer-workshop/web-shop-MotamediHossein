// خواندن سبد خرید از localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// ذخیره سبد خرید در localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// خواندن سفارش ها
function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}

// ذخیره سفارش ها
function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

// به روز کردن عدد کنار آیکون سبد خرید
function updateCartCount() {
    let cart = getCart();
    let count = 0;

    cart.forEach(function (item) {
        count += item.qty;
    });

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count;
    }
}

// اضافه کردن محصول به سبد خرید
function addToCart(product) {
    let cart = getCart();
    let found = cart.find(function (item) {
        return item.id == product.id;
    });

    if (found) {
        found.qty++;
    } else {
        product.qty = 1;
        cart.push(product);
    }

    saveCart(cart);
}
