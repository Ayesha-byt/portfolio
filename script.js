/* =================================
   MOBILE NAVIGATION
================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


/* Close menu after selecting a section */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


/* =================================
   CONTACT FORM VALIDATION
================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formSuccess = document.getElementById("formSuccess");

    let valid = true;

    /* Clear previous messages */

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formSuccess.textContent = "";

    name.classList.remove("invalid");
    email.classList.remove("invalid");
    message.classList.remove("invalid");


    /* Name validation */

    if (name.value.trim() === "") {

        nameError.textContent = "Please enter your name.";
        name.classList.add("invalid");

        valid = false;
    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {

        emailError.textContent = "Please enter your email.";
        email.classList.add("invalid");

        valid = false;

    } else if (!emailPattern.test(email.value.trim())) {

        emailError.textContent = "Please enter a valid email.";
        email.classList.add("invalid");

        valid = false;
    }


    /* Message validation */

    if (message.value.trim() === "") {

        messageError.textContent = "Please enter a message.";
        message.classList.add("invalid");

        valid = false;
    }


    /* Successful submission */

    if (valid) {

        formSuccess.textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    }

});


/* =================================
   ACTIVE NAVIGATION
================================= */

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

});