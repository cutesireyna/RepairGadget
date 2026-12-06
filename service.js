
// SEARCH SERVICES
const searchInput = document.getElementById("serviceSearch");

const serviceCards = document.querySelectorAll(".service-card");

const noResults = document.getElementById("noResults");

function searchServices() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let found = 0;

    serviceCards.forEach(card => {

        const serviceName = card.dataset.name.toLowerCase();
        const keywords = card.dataset.keywords.toLowerCase();

        if (
            serviceName.includes(searchValue) ||
            keywords.includes(searchValue)
        ) {

            card.style.display = "flex";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display = found === 0 ? "block" : "none";

}

searchInput.addEventListener("input", searchServices);


// CLICK SERVICE CARD
serviceCards.forEach(card => {

    card.addEventListener("click", function() {

        const serviceName = this.dataset.name;

        // Save selected service for the next page
        sessionStorage.setItem("selectedService", serviceName);

        // Open service details page
        window.location.href = "service-details.html";

    });

});


// NOTIFICATION BUTTON
const notificationButton =
    document.getElementById("notificationButton");

notificationButton.addEventListener("click", function() {

    window.location.href = "notifications.html";

});
// HAMBURGER MENU
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
});

// CLOSE MENU WHEN OVERLAY IS CLICKED
sidebarOverlay.addEventListener("click", function () {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
});

// CLOSE MENU AFTER SELECTING A PAGE
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    });
});
