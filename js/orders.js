// نمایش سفارش های ثبت شده
let orders = getOrders();
let ordersList = document.getElementById("orders-list");
let ordersEmpty = document.getElementById("orders-empty");
let ordersTable = document.querySelector(".orders-table");

if (ordersList) {
    ordersList.innerHTML = "";

    if (orders.length === 0) {
        if (ordersEmpty) ordersEmpty.style.display = "block";
        if (ordersTable) ordersTable.style.display = "none";
    } else {
        if (ordersEmpty) ordersEmpty.style.display = "none";
        if (ordersTable) ordersTable.style.display = "table";

        orders.forEach(function (order) {
            let names = order.items.map(function (item) {
                return item.name + " (" + item.qty + " عدد)";
            }).join("، ");

            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.date}</td>
                <td>${names}</td>
                <td>${order.total.toLocaleString("fa-IR")} تومان</td>
            `;

            ordersList.appendChild(row);
        });
    }
}
