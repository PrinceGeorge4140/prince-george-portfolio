// Welcome message
console.log("Welcome to Prince George's Portfolio!");

// Highlight navigation when clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Welcome notification
window.addEventListener("load", function() {
    console.log("Portfolio loaded successfully!");
});// Contact form demonstration
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for contacting Prince George!");

    contactForm.reset();
});const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for contacting Prince George!");

        contactForm.reset();
    });
}