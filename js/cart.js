// نمایش سبد خرید
function showCart() {
    let cart = getCart();
    let cartItems = document.getElementById("cart-items");
    let cartEmpty = document.getElementById("cart-empty");
    let cartSummary = document.getElementById("cart-summary");
    let cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = "block";
        if (cartSummary) cartSummary.style.display = "none";
    } else {
        if (cartEmpty) cartEmpty.style.display = "none";
        if (cartSummary) cartSummary.style.display = "block";

        cart.forEach(function (item) {
            let rowTotal = item.price * item.qty;
            total += rowTotal;

            let row = document.createElement("article");
            row.className = "cart-item";
            row.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>قیمت واحد: ${item.price.toLocaleString("fa-IR")} تومان</p>
                    <div class="quantity">
                        <button type="button" class="increase">+</button>
                        <span>${item.qty}</span>
                        <button type="button" class="decrease">−</button>
                    </div>
                    <p>جمع: ${rowTotal.toLocaleString("fa-IR")} تومان</p>
                    <button type="button" class="remove-button">حذف</button>
                </div>
            `;

            row.querySelector(".increase").addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            row.querySelector(".decrease").addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            row.querySelector(".remove-button").addEventListener("click", function () {
                removeFromCart(item.id);
            });

            cartItems.appendChild(row);
        });
    }

    if (cartTotal) {
        cartTotal.textContent = total.toLocaleString("fa-IR") + " تومان";
    }

    let finalTotal = document.getElementById("cart-final-total");
    if (finalTotal) {
        finalTotal.textContent = total.toLocaleString("fa-IR") + " تومان";
    }

    updateCartCount();
}

// تغییر تعداد محصول
function changeQuantity(id, amount) {
    let cart = getCart();
    let item = cart.find(function (product) {
        return product.id == id;
    });

    if (item) {
        item.qty += amount;

        if (item.qty < 1) {
            item.qty = 1;
        }
    }

    saveCart(cart);
    showCart();
}

// حذف محصول از سبد
function removeFromCart(id) {
    let cart = getCart();

    cart = cart.filter(function (item) {
        return item.id != id;
    });

    saveCart(cart);
    showCart();
}

showCart();
