// ===== Welcome Message (Home Page) =====
window.onload = function () {
    console.log("BrightWatch Website Loaded Successfully");
};

// ===== Buy Now Button Interaction =====
function buyNow() {
    alert("Thank you for choosing BrightWatch Pro!\nYour order has been placed.");
}

// ===== Contact Form Validation =====
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields.");
        return false;
    } else {
        alert("Message sent successfully!\nWe will contact you soon.");
        return true;
    }
}

// ===== Hover Effect Log (Extra Interaction) =====
function hoverProduct() {
    console.log("User is viewing the product");
}
// Image Slider
let images = [
    "c:\Users\Varsha.H\Downloads\i want smartwatch images.jpg",
    "c:\Users\Varsha.H\Downloads\change the color of the smart wTCH.jpg",
    "c:\Users\Varsha.H\Downloads\change the color of the smart wTCH (1).jpg"
];

let index = 0;

setInterval(() => {
    document.getElementById("slider").src = images[index];
    index = (index + 1) % images.length;
}, 2500);

// Offer Alert
function showOffer() {
    alert("🎉 Congratulations!\nYou unlocked up to 35% OFF on BrightWatch!");
}

// Scroll Interaction
function scrollToProducts() {
    window.location.href = "product.html";
}
