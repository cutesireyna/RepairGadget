
// ==========================================
// SIDEBAR NAVIGATION
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        // Allow normal HTML navigation
        // Do not use event.preventDefault()

    });

});


// ==========================================
// REPAIR SEARCH
// ==========================================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const repairCards = document.querySelectorAll(".repair-card");
const noResults = document.getElementById("noResults");

function searchRepairs() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let found = 0;

    repairCards.forEach(card => {

        const repairName = card.dataset.search.toLowerCase();

        if (repairName.includes(searchValue)) {

            card.style.display = "flex";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display = found === 0 ? "block" : "none";

}

if (searchButton && searchInput) {

    searchButton.addEventListener("click", searchRepairs);

    searchInput.addEventListener("input", searchRepairs);

    searchInput.addEventListener("keypress", function(event) {

        if (event.key === "Enter") {
            searchRepairs();
        }

    });

}


// ==========================================
// SERVICE CATEGORY
// ==========================================

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("click", function() {

        const category = this.dataset.category;

        window.location.href =
            "services.html?category=" + encodeURIComponent(category);

    });

});


// ==========================================
// BOOK A REPAIR BUTTON
// ==========================================

const bookButtons = document.querySelectorAll(".book-button");

bookButtons.forEach(button => {

    button.addEventListener("click", function() {

        window.location.href = "services.html";

    });

});


// ==========================================
// NOTIFICATIONS
// ==========================================

const notificationButton = document.getElementById("notificationButton");

if (notificationButton) {

    notificationButton.addEventListener("click", function() {

        window.location.href = "notifications.html";

    });

}

// MOBILE HAMBURGER MENU

const hamburger = document.getElementById("hamburger");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");

    hamburger.setAttribute("aria-expanded", "true");
    hamburger.innerHTML = "✕";
}

function closeSidebar() {
    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");

    hamburger.setAttribute("aria-expanded", "false");
    hamburger.innerHTML = "☰";
}

// Toggle menu
hamburger.addEventListener("click", function() {

    if (sidebar.classList.contains("active")) {
        closeSidebar();
    } else {
        openSidebar();
    }

});

// Close when clicking outside
sidebarOverlay.addEventListener("click", closeSidebar);

// Close after selecting a navigation link
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {
        closeSidebar();
    });

});

// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});
