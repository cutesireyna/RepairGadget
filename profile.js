
// =====================================
// PROFILE ELEMENTS
// =====================================

const editProfile = document.getElementById("editProfile");
const editModal = document.getElementById("editModal");
const closeModal = document.getElementById("closeModal");
const profileForm = document.getElementById("profileForm");


// PROFILE INFORMATION
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileAvatar = document.getElementById("profileAvatar");

const sidebarName = document.getElementById("sidebarName");
const sidebarEmail = document.getElementById("sidebarEmail");
const sidebarAvatar = document.getElementById("sidebarAvatar");

const editName = document.getElementById("editName");
const editEmail = document.getElementById("editEmail");


// =====================================
// UPDATE PROFILE INFORMATION
// =====================================

function updateProfile(name, email) {

    profileName.textContent = name;
    profileEmail.textContent = email;

    sidebarName.textContent = name;
    sidebarEmail.textContent = email;

    const initial = name.charAt(0).toUpperCase();

    profileAvatar.textContent = initial;
    sidebarAvatar.textContent = initial;

    editName.value = name;
    editEmail.value = email;

}


// =====================================
// LOAD SAVED PROFILE
// =====================================

const savedProfile = localStorage.getItem("repairGadgetProfile");

if (savedProfile) {

    try {

        const profile = JSON.parse(savedProfile);

        if (profile.name && profile.email) {
            updateProfile(profile.name, profile.email);
        }

    } catch (error) {
        console.log("Unable to load saved profile.");
    }

}


// =====================================
// OPEN EDIT PROFILE
// =====================================

editProfile.addEventListener("click", function() {

    editModal.classList.add("show");

});


// =====================================
// CLOSE EDIT PROFILE
// =====================================

closeModal.addEventListener("click", function() {

    editModal.classList.remove("show");

});


// =====================================
// SAVE PROFILE CHANGES
// =====================================

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = editName.value.trim();
    const email = editEmail.value.trim();

    if (!name || !email) {

        alert("Please complete all fields.");
        return;

    }

    const updatedProfile = {
        name: name,
        email: email
    };

    localStorage.setItem(
        "repairGadgetProfile",
        JSON.stringify(updatedProfile)
    );

    updateProfile(name, email);

    editModal.classList.remove("show");

    alert("Your profile has been updated!");

});


// =====================================
// CLOSE EDIT MODAL WHEN CLICKING OUTSIDE
// =====================================

editModal.addEventListener("click", function(event) {

    if (event.target === editModal) {
        editModal.classList.remove("show");
    }

});


// =====================================
// PROFILE OPTIONS
// =====================================

const optionModal = document.getElementById("optionModal");
const optionTitle = document.getElementById("optionTitle");
const optionDescription = document.getElementById("optionDescription");
const closeOptionModal = document.getElementById("closeOptionModal");


// OPTION INFORMATION
const optionInformation = {

    addresses: {
        title: "Saved addresses",
        description:
            "You don't have any saved addresses yet. " +
            "Your repair pickup and delivery addresses can be managed here."
    },

    payments: {
        title: "Payment methods",
        description:
            "You don't have any saved payment methods yet. " +
            "Payment options can be added here when the payment feature is connected."
    },

    settings: {
        title: "Notification settings",
        description:
            "Notification preferences will be available here. " +
            "You can manage updates about repair bookings and repair status."
    },

    help: {
        title: "Help & support",
        description:
            "Need help with your repair? Contact the Repair Gadget support team for assistance."
    }

};


// OPEN PROFILE OPTIONS
document.querySelectorAll("[data-action]").forEach(button => {

    button.addEventListener("click", function() {

        const action = this.dataset.action;
        const information = optionInformation[action];

        if (information) {

            optionTitle.textContent = information.title;

            optionDescription.textContent =
                information.description;

            optionModal.classList.add("show");

        }

    });

});


// CLOSE OPTIONS MODAL
closeOptionModal.addEventListener("click", function() {

    optionModal.classList.remove("show");

});


// CLOSE OPTIONS WHEN CLICKING OUTSIDE
optionModal.addEventListener("click", function(event) {

    if (event.target === optionModal) {
        optionModal.classList.remove("show");
    }

});


// =====================================
// MOBILE HAMBURGER MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");


function openSidebar() {

    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");

    menuToggle.innerHTML = "✕";
    menuToggle.setAttribute("aria-expanded", "true");

}


function closeSidebar() {

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");

    menuToggle.innerHTML = "☰";
    menuToggle.setAttribute("aria-expanded", "false");

}


// TOGGLE SIDEBAR
if (menuToggle && sidebar && sidebarOverlay) {

    menuToggle.addEventListener("click", function() {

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
