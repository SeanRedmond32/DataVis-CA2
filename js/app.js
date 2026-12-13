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

const copyButtons = document.querySelectorAll("[data-copy-value]");
const copyStatus = document.querySelector(".copy-status");

async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();

    const copied = document.execCommand("copy");
    textArea.remove();

    if (!copied) {
        throw new Error("Copy command was unsuccessful");
    }
}

copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        const icon = button.querySelector("i");

        try {
            await copyText(button.dataset.copyValue);
            copyStatus.textContent = `${button.dataset.copyLabel} copied`;
            copyStatus.classList.remove("is-error");
            icon.className = "bi bi-check-lg";

            window.setTimeout(() => {
                icon.className = "bi bi-copy";
            }, 1800);
        } catch (error) {
            copyStatus.textContent = `Unable to copy ${button.dataset.copyLabel}`;
            copyStatus.classList.add("is-error");
        }
    });
});
