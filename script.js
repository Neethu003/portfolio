/* ==========================================================================
   NEETHU K - PERSONAL PORTFOLIO JAVASCRIPT
   Handles light/dark theme toggle, typing animation, active nav tracking,
   mobile menu auto-close, navbar scroll shadow, and copy email button.
   ========================================================================== */


/* 1. LIGHT / DARK THEME TOGGLE */

const THEME_STORAGE_KEY = "portfolio-theme";

const MOON_ICON = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2.1"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>`;

const SUN_ICON = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2.1"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>`;

function applyTheme(theme) {
    const htmlElement = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");

    if (theme === "dark") {
        htmlElement.setAttribute("data-theme", "dark");
    } else {
        htmlElement.removeAttribute("data-theme");
    }

    if (toggleBtn) {
        const isDark = theme === "dark";
        const label = isDark ? "Light Mode" : "Dark Mode";
        toggleBtn.innerHTML =
            (isDark ? SUN_ICON : MOON_ICON) +
            `<span class="theme-toggle-label">${label}</span>`;
        toggleBtn.setAttribute("aria-label", `Switch to ${label.toLowerCase()}`);
        toggleBtn.setAttribute("title", `Switch to ${label.toLowerCase()}`);
        toggleBtn.setAttribute("aria-pressed", String(isDark));
    }
}

function setupThemeToggle() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
    applyTheme(savedTheme);

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        const isCurrentlyDark =
            document.documentElement.getAttribute("data-theme") === "dark";
        const nextTheme = isCurrentlyDark ? "light" : "dark";

        applyTheme(nextTheme);
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    });
}


/* 2. TYPING ROLE ANIMATION (HERO SECTION) */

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


/* 3. NAVBAR SCROLL SHADOW */

function updateNavbarShadow() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    if (window.scrollY > 20) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
}


/* 4. ACTIVE NAV LINK HIGHLIGHTING (SCROLL SPY) */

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


/* 5. CLOSE MOBILE MENU AFTER CLICKING A LINK */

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


/* 6. COPY EMAIL BUTTON (CONTACT SECTION) */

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


/* 7. INITIALIZE EVERYTHING WHEN PAGE LOADS */

document.addEventListener("DOMContentLoaded", () => {
    setupThemeToggle();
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
