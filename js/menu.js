// منوی همبرگری
let menuButton = document.getElementById("menu-toggle");
let mainNav = document.getElementById("main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("active");
    });
}
