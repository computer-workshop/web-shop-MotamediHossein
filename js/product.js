// نمایش اطلاعات محصول انتخاب شده
let selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));

if (selectedProduct) {
    let productName = document.getElementById("detail-name");
    let productImage = document.getElementById("detail-image");
    let productAuthor = document.getElementById("detail-author");
    let productPrice = document.getElementById("detail-price");
    let productDescription = document.getElementById("detail-description");

    if (productName) productName.textContent = selectedProduct.name;
    if (productImage) {
        productImage.src = selectedProduct.image;
        productImage.alt = "جلد کتاب " + selectedProduct.name;
    }
    if (productAuthor) productAuthor.textContent = selectedProduct.author;
    if (productPrice) {
        productPrice.textContent = selectedProduct.price.toLocaleString("fa-IR") + " تومان";
    }
    if (productDescription && selectedProduct.description) {
        productDescription.textContent = selectedProduct.description;
    }

    let addButton = document.getElementById("detail-add-cart");

    if (addButton) {
        addButton.addEventListener("click", function () {
            addToCart({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                image: selectedProduct.image
            });
            alert("محصول به سبد خرید اضافه شد.");
        });
    }
} else {
    let productInfo = document.querySelector(".product-info");
    if (productInfo) {
        productInfo.innerHTML = '<p>ابتدا یک محصول را از صفحه محصولات انتخاب کنید.</p><a class="main-button" href="products.html">رفتن به محصولات</a>';
    }
}
