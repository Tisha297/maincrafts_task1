function showMenu() {
    const menu = document.querySelector(".nav-links");
    menu.classList.toggle("show");
}


// Mobile dropdown
const service = document.querySelector(".service-menu");

service.addEventListener("click", function () {
    if (window.innerWidth <= 768) {
        service.classList.toggle("open");
    }
});