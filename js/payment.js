// ثبت سفارش
let paymentForm = document.getElementById("payment-form");

if (paymentForm) {
    paymentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let cart = getCart();

        if (cart.length === 0) {
            alert("سبد خرید شما خالی است.");
            return;
        }

        let total = 0;
        let orderItems = [];

        cart.forEach(function (item) {
            total += item.price * item.qty;

            orderItems.push({
                name: item.name,
                qty: item.qty
            });
        });

        let today = new Date();
        let date = today.toLocaleDateString("fa-IR");

        let order = {
            id: Date.now(),
            date: date,
            items: orderItems,
            total: total
        };

        let orders = getOrders();
        orders.unshift(order);
        saveOrders(orders);

        // بعد از ثبت سفارش، سبد خالی می شود
        saveCart([]);

        window.location.href = "success.html";
    });
}
