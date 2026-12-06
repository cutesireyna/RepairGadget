
// =====================================
// MOBILE HAMBURGER SIDEBAR
// =====================================

const sidebar = document.querySelector(".sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function() {
    if (sidebar.classList.contains("open")) {
        closeSidebar();
    } else {
        openSidebar();
    }
});

sidebarOverlay.addEventListener("click", closeSidebar);

// Close sidebar after selecting a page
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", closeSidebar);
});

// Close sidebar using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeSidebar();
    }
});


// =====================================
// REPAIR STATUS COUNTS
// =====================================

const allCount = document.getElementById("allCount");
const pendingCount = document.getElementById("pendingCount");
const progressCount = document.getElementById("progressCount");
const completedCount = document.getElementById("completedCount");

const repairList = document.getElementById("repairList");

// Temporary repair data
let repairs = [];


// =====================================
// UPDATE REPAIR COUNTS
// =====================================

function updateCounts() {

    allCount.textContent = repairs.length;

    pendingCount.textContent = repairs.filter(
        repair => repair.status === "pending"
    ).length;

    progressCount.textContent = repairs.filter(
        repair => repair.status === "in-progress"
    ).length;

    completedCount.textContent = repairs.filter(
        repair => repair.status === "completed"
    ).length;

}


// =====================================
// FILTER BUTTONS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedStatus = this.dataset.status;

        displayRepairs(selectedStatus);

    });

});


// =====================================
// DISPLAY REPAIRS
// =====================================

function displayRepairs(status) {

    const filteredRepairs = status === "all"
        ? repairs
        : repairs.filter(repair => repair.status === status);

    if (filteredRepairs.length === 0) {

        repairList.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">▤</div>

                <h2>No repairs yet</h2>

                <p>
                    When you book a repair, it shows up here so you
                    <br class="desktop-break">
                    can follow every step.
                </p>

                <button class="book-button"
                    onclick="window.location.href='services.html'">
                    Book a repair
                </button>

            </div>
        `;

        return;
    }

    repairList.innerHTML = filteredRepairs.map(repair => `

        <div class="repair-card">

            <h3>${repair.device}</h3>

            <p>${repair.service}</p>

            <span class="repair-status ${repair.status}">
                ${repair.status.replace("-", " ")}
            </span>

        </div>

    `).join("");

}


// =====================================
// NOTIFICATIONS BUTTON
// =====================================

const notificationButton =
    document.getElementById("notificationButton");

notificationButton.addEventListener("click", function() {

    window.location.href = "notifications.html";

});


// =====================================
// INITIALIZE PAGE
// =====================================

updateCounts();
displayRepairs("all");
