/* =================================================================
   Little Nest — Baby Care Home Page
   Interactivity: cart, mobile nav, scroll effects, reveal, forms
   ================================================================= */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  function closeMobileNav() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("open");
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.classList.toggle("open", !open);
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMobileNav);
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  var backToTop = document.getElementById("back-to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (backToTop) backToTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var i = el.style.getPropertyValue("--i");
          if (i) el.style.transitionDelay = (parseInt(i, 10) * 0.08) + "s";
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Cart ---------- */
  var cartCountEl = document.getElementById("cart-count");
  var cartBtn = document.getElementById("cart-btn");
  var toast = document.getElementById("toast");
  var toastText = document.getElementById("toast-text");
  var cartCount = 0;
  var toastTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.hidden = false;
    // force reflow so the transition runs reliably
    void toast.offsetWidth;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.hidden = true; }, 400);
    }, 2200);
  }

  function updateCartBadge() {
    if (!cartCountEl) return;
    cartCount += 1;
    cartCountEl.textContent = String(cartCount);
    cartCountEl.hidden = false;
    if (cartBtn) {
      cartBtn.classList.add("bump");
      setTimeout(function () { cartBtn.classList.remove("bump"); }, 400);
    }
  }

  document.querySelectorAll(".add-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var card = btn.closest(".product-card, .power-card, .gift-card, .gift-option");
      var name = card ? card.getAttribute("data-name") : "Item";
      var price = card ? card.getAttribute("data-price") : null;
      updateCartBadge();
      if (price) {
        showToast("Added " + name + " to cart · ₹" + price);
      } else {
        showToast("Added " + name + " to cart");
      }
    });
  });

  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      if (cartCount === 0) {
        showToast("Your cart is empty — add something lovely");
      } else {
        showToast(cartCount + " item" + (cartCount > 1 ? "s" : "") + " in your cart");
      }
    });
  }

  /* ---------- Newsletter form ---------- */
  var form = document.getElementById("newsletter-form");
  var emailInput = document.getElementById("newsletter-email");
  var msg = document.getElementById("newsletter-msg");

  if (form && emailInput && msg) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = emailInput.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      msg.classList.remove("success", "error");
      if (!valid) {
        msg.textContent = "Please enter a valid email address.";
        msg.classList.add("error");
        emailInput.focus();
        return;
      }
      msg.textContent = "Thank you! Welcome to the Little Nest family 🌱";
      msg.classList.add("success");
      emailInput.value = "";
    });
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById("contact-form");
  var contactMsg = document.getElementById("contact-msg");
  if (contactForm && contactMsg) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = contactForm.querySelector("#contact-name");
      var email = contactForm.querySelector("#contact-email");
      var validEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      contactMsg.classList.remove("success", "error");
      if (!name || !name.value.trim()) {
        contactMsg.textContent = "Please tell us your name.";
        contactMsg.classList.add("error");
        return;
      }
      if (!validEmail) {
        contactMsg.textContent = "Please enter a valid email address.";
        contactMsg.classList.add("error");
        return;
      }
      contactMsg.textContent = "Thanks for reaching out, " + name.value.trim() + "! We'll reply soon.";
      contactMsg.classList.add("success");
      contactForm.reset();
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Active nav link highlighting ---------- */
  var navLinks = document.querySelectorAll(".primary-nav a");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id && id.charAt(0) === "#" && id.length > 1) {
      var sec = document.querySelector(id);
      if (sec) sections.push({ link: link, sec: sec });
    }
  });

  if ("IntersectionObserver" in window && sections.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var match = sections.filter(function (s) { return s.sec === entry.target; })[0];
          if (match) {
            navLinks.forEach(function (l) { l.classList.remove("active"); });
            match.link.classList.add("active");
          }
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { navIO.observe(s.sec); });
  }
})();
