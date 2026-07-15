const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when a link is clicked

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});

// Contact Form

const form =
document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank you! Your message has been sent."
    );

    form.reset();
});