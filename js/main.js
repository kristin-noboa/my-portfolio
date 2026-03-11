/* ========================================
   main.js — Portfolio Interactions
   ======================================== */

(function () {
  "use strict";

  /* ------------------------------------
     Reduced Motion Check
  ------------------------------------ */

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------
     1. Scroll-Triggered Fade-In
     (Intersection Observer)
  ------------------------------------ */

  var fadeElements = document.querySelectorAll(".fade-in");

  if (!prefersReducedMotion) {
    var observerOptions = {
      root: null,
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.15,
    };

    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Show everything immediately
    fadeElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* ------------------------------------
     2. Active Nav-Link Highlight
  ------------------------------------ */

  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-links a");

  function updateActiveLink() {
    var scrollY = window.scrollY + 120;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* ------------------------------------
     3. Navbar Scroll Effect
  ------------------------------------ */

  var navbar = document.querySelector(".navbar");

  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();

  /* ------------------------------------
     4. Mobile Navigation Toggle
  ------------------------------------ */

  var navToggle = document.querySelector(".nav-toggle");
  var navLinksList = document.querySelector(".nav-links");

  function openMenu() {
    navToggle.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
    navLinksList.classList.add("open");
  }

  function closeMenu() {
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navLinksList.classList.remove("open");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navLinksList.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinksList.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  // Close menu on click outside
  document.addEventListener("click", function (e) {
    if (
      navLinksList.classList.contains("open") &&
      !navLinksList.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ------------------------------------
     5. Cursor Glow Effect
  ------------------------------------ */

  var cursorGlow = document.querySelector(".cursor-glow");
  var hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  var mouseX = 0;
  var mouseY = 0;
  var glowActive = false;

  if (hasFinePointer && cursorGlow && !prefersReducedMotion) {
    document.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!glowActive) {
        glowActive = true;
        cursorGlow.classList.add("active");
      }
    });

    document.addEventListener("mouseleave", function () {
      glowActive = false;
      cursorGlow.classList.remove("active");
    });

    // Animate with requestAnimationFrame for smooth 60fps
    function updateGlow() {
      cursorGlow.style.left = mouseX + "px";
      cursorGlow.style.top = mouseY + "px";
      requestAnimationFrame(updateGlow);
    }
    requestAnimationFrame(updateGlow);
  }
})();
