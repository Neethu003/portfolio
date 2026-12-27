/* ==========================================================================
   NEETHU K - PERSONAL PORTFOLIO JAVASCRIPT
   Handles typing animation, navbar active link tracking, mobile menu close,
   scroll shadow, and one-click email copying.
   ========================================================================== */


/* 1. TYPING ROLE ANIMATION (HERO SECTION) */

const roles = [
    "AI & ML Engineering Student",
    "Machine Learning Developer",
    "Python Developer",
    "Frontend Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typingElement = document.getElementById("typing-text");
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingElement.textContent = currentRole.substring(0, characterIndex + 1);
        characterIndex++;

        if (characterIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }
    } else {
        typingElement.textContent = currentRole.substring(0, characterIndex - 1);
        characterIndex--;

        if (characterIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 45 : 90);
}


/* 2. NAVBAR SCROLL SHADOW */

function updateNavbarShadow() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    if (window.scrollY > 20) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
}


/* 3. ACTIVE NAV LINK HIGHLIGHTING (SCROLL SPY) */

function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar .nav-link[href^='#']");

    if (sections.length === 0 || navLinks.length === 0) return;

    let currentSectionId = "home";
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        const targetId = link.getAttribute("href").substring(1);

        if (targetId === currentSectionId) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
}


/* 4. CLOSE MOBILE MENU AFTER CLICKING A LINK */

function setupMobileMenuAutoClose() {
    const navCollapse = document.getElementById("navbarNav");
    if (!navCollapse || typeof bootstrap === "undefined") return;

    const menuItems = navCollapse.querySelectorAll(".nav-link, .nav-resume-btn");

    menuItems.forEach((item) => {
        item.addEventListener("click", () => {
            if (navCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
                bsCollapse.hide();
            }
        });
    });
}


/* 5. COPY EMAIL BUTTON (CONTACT SECTION) */

function setupCopyEmailButton() {
    const copyButton = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    const emailAddress = "neethukumarswamy417@gmail.com";

    if (!copyButton || !feedback) return;

    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            feedback.textContent = "Email address copied to clipboard!";
        } catch {
            feedback.textContent = "Please copy manually: " + emailAddress;
        }

        setTimeout(() => {
            feedback.textContent = "";
        }, 3000);
    });
}


/* 6. INITIALIZE EVERYTHING WHEN PAGE LOADS */

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    updateNavbarShadow();
    updateActiveNavLink();
    setupMobileMenuAutoClose();
    setupCopyEmailButton();
});

window.addEventListener("scroll", () => {
    updateNavbarShadow();
    updateActiveNavLink();
});
