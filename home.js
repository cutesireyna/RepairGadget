// ==========================================
// DISPLAY RECENT REPAIRS
// ==========================================

const recentRepairs = document.getElementById("recentRepairs");

function displayRecentRepairs() {

    const repairs =
        JSON.parse(localStorage.getItem("repairBookings")) || [];

    if (repairs.length === 0) {

        recentRepairs.innerHTML = `
            <div class="empty-icon">▤</div>
            <h3>No repairs yet</h3>
            <p>Book your first repair and track it here.</p>
            <button class="blue-button book-button">
                Book a repair
            </button>
        `;

        recentRepairs.querySelector(".book-button")
            .addEventListener("click", function() {
                window.location.href = "services.html";
            });

        return;
    }

    // Show the latest 3 bookings
    const latestRepairs = repairs.slice(-3).reverse();

    recentRepairs.innerHTML = latestRepairs.map(repair => `
        <div class="recent-repair-item">
            <h4>${repair.device || "Gadget"}</h4>
            <p>${repair.service || "Repair service"}</p>
            <span>${repair.status || "Pending"}</span>
        </div>
    `).join("");
}

displayRecentRepairs();
