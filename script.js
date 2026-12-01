// CV Maker - JavaScript

// Get HTML elements
const nameInput = document.getElementById("fullName");
const jobInput = document.getElementById("jobTitle");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const summaryInput = document.getElementById("summary");

// Update CV Preview
function updateCV() {
document.getElementById("previewName").textContent =
nameInput.value || "Your Name";

document.getElementById("previewJob").textContent =
    jobInput.value || "Your Professional Title";

document.getElementById("previewEmail").textContent =
    emailInput.value || "Your Email";

document.getElementById("previewPhone").textContent =
    phoneInput.value || "Your Phone";

document.getElementById("previewAddress").textContent =
    addressInput.value || "Your Address";

document.getElementById("previewSummary").textContent =
    summaryInput.value || "Your professional summary";
}

// Save CV information
function saveCV() {
const cvData = {
name: nameInput.value,
job: jobInput.value,
email: emailInput.value,
phone: phoneInput.value,
address: addressInput.value,
summary: summaryInput.value
};

localStorage.setItem("myCV", JSON.stringify(cvData));

alert("Your CV has been saved successfully!");
}

// Load saved CV
function loadCV() {
const savedData = localStorage.getItem("myCV");

if (savedData) {
    const cv = JSON.parse(savedData);

    nameInput.value = cv.name || "";
    jobInput.value = cv.job || "";
    emailInput.value = cv.email || "";
    phoneInput.value = cv.phone || "";
    addressInput.value = cv.address || "";
    summaryInput.value = cv.summary || "";

    updateCV();
}
}

// Download / Print CV
function downloadCV() {
window.print();
}

// Update preview when typing
document.querySelectorAll(".cv-input").forEach(input => {
input.addEventListener("input", updateCV);
});

// Load saved information
loadCV();