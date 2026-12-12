const sidebar = document.querySelector("#page-sidebar");
const toggle = document.querySelector(".sidebar-toggle");
const toggleIcon = toggle.querySelector(".sidebar-toggle-icon");
const headingList = sidebar.querySelector(".sidebar-links");
const backToTop = document.querySelector(".back-to-top");

function setSidebarOpen(isOpen) {
    sidebar.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggleIcon.classList.toggle("bi-list", !isOpen);
    toggleIcon.classList.toggle("bi-x-lg", isOpen);
}

toggle.addEventListener("click", () => {
    setSidebarOpen(!sidebar.classList.contains("is-open"));
});

headingList.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setSidebarOpen(false);
    }
});

function updateBackToTop() {
    backToTop.classList.toggle("is-visible", window.scrollY > 300);
}

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
