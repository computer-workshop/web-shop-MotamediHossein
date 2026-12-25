// خواندن اطلاعات محصول از کارت و افزودن آن به سبد
let productCards = document.querySelectorAll(".product-card");

productCards.forEach(function (card) {
    let addButton = card.querySelector(".add-cart-button");
    let detailLink = card.querySelector(".detail-link");

    if (addButton) {
        addButton.addEventListener("click", function () {
            let product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: Number(card.dataset.price),
                image: card.querySelector("img").getAttribute("src")
            };

            addToCart(product);
            alert("محصول به سبد خرید اضافه شد.");
        });
    }

    // اطلاعات محصول انتخاب شده در localStorage ذخیره می شود
    if (detailLink) {
        detailLink.addEventListener("click", function () {
            let product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: Number(card.dataset.price),
                image: card.querySelector("img").getAttribute("src"),
                author: card.dataset.author || "",
                description: card.dataset.description || ""
            };

            localStorage.setItem("selectedProduct", JSON.stringify(product));
        });
    }
});

// فیلتر دسته بندی و جستجوی محصولات
let searchInput = document.getElementById("search");
let noResult = document.getElementById("no-result");
let filterButtons = document.querySelectorAll(".filter-buttons button");

let selectedCategory = "all";
let searchText = "";

function filterProducts() {
    let visibleCount = 0;

    productCards.forEach(function (card) {
        let categories = card.dataset.category.split(" ");
        let name = card.dataset.name.toLowerCase();

        let categoryMatch = selectedCategory === "all" ||
            categories.includes(selectedCategory);
        let searchMatch = name.includes(searchText);

        if (categoryMatch && searchMatch) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noResult) {
        noResult.style.display = visibleCount === 0 ? "block" : "none";
    }
}

if (searchInput) {
    searchInput.addEventListener("input", function () {
        searchText = searchInput.value.trim().toLowerCase();
        filterProducts();
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        filterProducts();
    });
});

// نمایش همه محصولات در شروع صفحه
filterProducts();
