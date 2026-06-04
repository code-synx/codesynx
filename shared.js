(function () {
  "use strict";

  function showToast(message) {
    var existing = document.querySelector(".toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add("show");
    });
    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.remove(); }, 300);
    }, 2800);
  }

  window.showToast = showToast;

  function initSpotlight() {
    var spotlight = document.querySelector(".spotlight");
    if (!spotlight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.addEventListener("mousemove", function (e) {
      spotlight.style.left = e.clientX + "px";
      spotlight.style.top = e.clientY + "px";
    });
  }

  function initNavbar() {
    var navbar = document.querySelector(".navbar");
    if (!navbar) return;

    window.addEventListener("scroll", function () {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });

    var navToggle = navbar.querySelector(".nav-toggle");
    if (!navToggle) return;

    navToggle.addEventListener("click", function () {
      var open = navbar.classList.toggle("menu-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navbar.querySelectorAll(".nav-links a, .nav-actions a").forEach(function (link) {
      link.addEventListener("click", function () {
        navbar.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavbar();
    initSpotlight();
  });
})();
