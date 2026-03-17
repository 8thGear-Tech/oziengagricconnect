const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");

});


/* Close menu when clicking a link */

const mobileLinks = document.querySelectorAll(".mobile-nav-link");

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {

        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");

    });
});
