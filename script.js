// Welcome message
window.onload = function () {
    alert("Welcome to Our Cousins Website ❤️");
};

// Select all cards
const cards = document.querySelectorAll(".card");

// Add click effect
cards.forEach(card => {
    card.addEventListener("click", () => {

        // Get cousin name
        const name = card.querySelector("h2").innerText;

        // Show message
        alert("You clicked on " + name + " 😊");
    });
});