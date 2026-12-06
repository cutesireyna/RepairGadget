
// GET NOTIFICATION ELEMENTS
const notificationList = document.getElementById("notificationList");
const unreadText = document.getElementById("unreadText");
const markAllRead = document.getElementById("markAllRead");
const sidebarCount = document.getElementById("sidebarCount");
const topDot = document.getElementById("topDot");


// INITIAL NOTIFICATION DATA
let notifications = [
    {
        id: "welcome",
        title: "Welcome to Repair Gadget",
        message: "Book your first repair in about a minute.",
        date: "Dec 6, 2026 · 3:36 PM",
        unread: true
    }
];


// UPDATE NOTIFICATION COUNTS
function updateNotificationCount() {

    const unreadCount = notifications.filter(
        notification => notification.unread
    ).length;

    unreadText.textContent = unreadCount + " unread";

    sidebarCount.textContent = unreadCount;
    sidebarCount.style.display = unreadCount > 0 ? "grid" : "none";

    topDot.textContent = unreadCount;
    topDot.style.display = unreadCount > 0 ? "grid" : "none";
}


// DISPLAY NOTIFICATIONS
function displayNotifications() {

    notificationList.innerHTML = "";

    notifications.forEach(notification => {

        const card = document.createElement("div");

        card.className = notification.unread
            ? "notification-card unread"
            : "notification-card";

        card.innerHTML = `
            <div class="notification-icon">♧</div>

            <div class="notification-details">
                <h3>${notification.title}</h3>
                <p>${notification.message}</p>

                <span class="notification-date">
                    ${notification.date}
                </span>
            </div>

            <span class="unread-indicator"></span>
        `;

        notificationList.appendChild(card);

    });

    updateNotificationCount();
}


// MARK ALL AS READ
markAllRead.addEventListener("click", function() {

    notifications.forEach(notification => {
        notification.unread = false;
    });

    displayNotifications();

});


// BACK BUTTON
function goBack() {

    if (
        document.referrer &&
        new URL(document.referrer).origin === window.location.origin
    ) {
        window.history.back();
    } else {
        window.location.href = "home.html";
    }

}


// MOBILE HAMBURGER MENU
const hamburger = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");


function openSidebar() {

    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");

    hamburger.innerHTML = "✕";
    hamburger.setAttribute("aria-expanded", "true");

}


function closeSidebar() {

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");

    hamburger.innerHTML = "☰";
    hamburger.setAttribute("aria-expanded", "false");

}


// TOGGLE MENU
if (hamburger && sidebar && sidebarOverlay) {

    hamburger.addEventListener("click", function() {

        if (sidebar.classList.contains("open")) {
            closeSidebar();
        } else {
            openSidebar();
        }

    });

    // CLOSE WHEN CLICKING OUTSIDE
    sidebarOverlay.addEventListener("click", closeSidebar);

    // CLOSE AFTER CLICKING NAVIGATION
    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", closeSidebar);

    });

    // CLOSE USING ESCAPE KEY
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeSidebar();
        }

    });

}


// INITIALIZE
displayNotifications();
