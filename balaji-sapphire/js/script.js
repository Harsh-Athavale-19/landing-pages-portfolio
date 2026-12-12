/* =========================================================
   BALAJI SAPPHIRE
   ========================================================= */

/* =========================================================
   AUTO POPUP (independent block - keep this at the TOP)
   ========================================================= */
window.addEventListener("load", function () {
  setTimeout(function () {
    try {
      const modalEl = document.getElementById("enquiryModal");
      if (!modalEl || typeof bootstrap === "undefined") return;
      // agar user ne pehle se koi popup/menu khol rakha hai to dobara mat kholo
      if (document.querySelector(".modal.show, .offcanvas.show")) return;
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    } catch (e) {
      console.error("Auto popup error:", e);
    }
  }, 5000);
});

/* ---------------------------------------------------------
   SETTINGS –
   --------------------------------------------------------- */

// Does the visitor prefer less motion? (accessibility)
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* ---------------------------------------------------------
   1. IMAGE FALLBACK
   If any image fails to load (wrong path, no internet), show a
   simple navy placeholder instead of a broken image icon.
   --------------------------------------------------------- */
const placeholderSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
      '<rect width="1200" height="800" fill="#142b50"/>' +
      '<text x="600" y="410" font-family="Arial" font-size="36" fill="#b9a477" text-anchor="middle">Image placeholder</text>' +
      "</svg>",
  );

// "true" at the end means: also catch errors from images that don't bubble the event
document.addEventListener(
  "error",
  function (event) {
    const img = event.target;
    if (img.tagName === "IMG" && !img.dataset.failed) {
      img.dataset.failed = "true"; // stops an endless loop
      img.src = placeholderSvg;
    }
  },
  true,
);

/* ---------------------------------------------------------
   2. SCROLL EFFECTS
   - Header changes colour after scrolling
   - Progress bar fills
   - Active menu link follows the section you are viewing
   - Small parallax on images with class "parallax"
   --------------------------------------------------------- */
const header = document.getElementById("siteHeader");
const progressBar = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("main section[id]");
const desktopLinks = document.querySelectorAll(".nav-item-link");
const parallaxImages = document.querySelectorAll(".parallax");

function onScroll() {
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

  // Header background
  header.classList.toggle("scrolled", scrollTop > 60);

  // Progress bar width
  progressBar.style.width = (scrollTop / pageHeight) * 100 + "%";

  // Active link: the last section whose top has passed the header
  let currentId = "home";
  sections.forEach(function (section) {
    if (scrollTop + 140 >= section.offsetTop) {
      currentId = section.id;
    }
  });
  desktopLinks.forEach(function (link) {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentId,
    );
  });

  // Parallax (skipped if the visitor prefers reduced motion)
  if (!reducedMotion) {
    parallaxImages.forEach(function (img) {
      const speed = parseFloat(img.dataset.speed) || 0.05;
      const rect = img.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * speed;
      img.style.transform = "translateY(" + offset + "px) scale(1.12)";
    });
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------------------------------------------------------
   3. HERO SLIDER
   Fades between the images every 6 seconds. Dots are clickable.
   --------------------------------------------------------- */
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll("#heroDots button");
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = index;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function startSlider() {
  slideTimer = setInterval(function () {
    showSlide((currentSlide + 1) % slides.length);
  }, 6000);
}

dots.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    clearInterval(slideTimer);
    showSlide(index);
    startSlider();
  });
});
startSlider();

/* ---------------------------------------------------------
   4. REVEAL ON SCROLL
   Elements with class "reveal" or "reveal-img" fade in when they
   enter the screen. data-delay="200" adds a delay (staggering).
   --------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(function () {
          entry.target.classList.add("visible");
        }, delay);
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal, .reveal-img").forEach(function (el) {
  revealObserver.observe(el);
});

/* ---------------------------------------------------------
   5. ANIMATED COUNTERS
   Needs a number in data-count. Empty data-count keeps "TBC".
   --------------------------------------------------------- */
function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (isNaN(target)) return; // no number yet, leave "TBC"

  if (reducedMotion) {
    el.textContent = target + suffix;
    return;
  }

  const duration = 1800; // milliseconds
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target) + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target + suffix;
    }
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 },
);
document.querySelectorAll(".stat-number").forEach(function (el) {
  counterObserver.observe(el);
});

/* ---------------------------------------------------------
   6. LIGHTBOX
   Any link with the attribute data-lightbox opens in a popup viewer.
   Previous / next buttons, arrow keys and Esc all work.
   --------------------------------------------------------- */
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbCaption = document.getElementById("lbCaption");
const lightboxLinks = Array.from(document.querySelectorAll("[data-lightbox]"));
let lbIndex = 0;

function showLightboxImage(index) {
  // wrap around at the start and the end
  lbIndex = (index + lightboxLinks.length) % lightboxLinks.length;
  const link = lightboxLinks[lbIndex];
  lbImage.dataset.failed = ""; // allow the fallback again for the new image
  lbImage.src = link.getAttribute("href");
  lbImage.alt = link.dataset.caption || "";
  lbCaption.textContent = link.dataset.caption || "";
}

function openLightbox(index) {
  showLightboxImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

lightboxLinks.forEach(function (link, index) {
  link.addEventListener("click", function (event) {
    event.preventDefault(); // don't navigate to the image file
    openLightbox(index);
  });
});

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", function () {
  showLightboxImage(lbIndex - 1);
});
document.getElementById("lbNext").addEventListener("click", function () {
  showLightboxImage(lbIndex + 1);
});
// Clicking the dark background closes it
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showLightboxImage(lbIndex - 1);
  if (event.key === "ArrowRight") showLightboxImage(lbIndex + 1);
});

/* ---------------------------------------------------------
   7. MOBILE MENU
   Close the slide-in menu first, then scroll to the section.
   (Bootstrap locks page scrolling while the menu is open.)
   --------------------------------------------------------- */
const mobileMenu = document.getElementById("mobileMenu");

document.querySelectorAll(".mobile-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));

    mobileMenu.addEventListener(
      "hidden.bs.offcanvas",
      function () {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      },
      { once: true },
    );
    bootstrap.Offcanvas.getOrCreateInstance(mobileMenu).hide();
  });
});

/* ---------------------------------------------------------
   8. FORMS (contact form + popup modal share this code)
   Every <form class="enquiry-form"> is validated here.
   --------------------------------------------------------- */
function showError(input, message) {
  input.classList.add("is-invalid");
  // The error message div sits right after the input (or after the label for checkboxes)
  const box = input.closest(".mb-3").querySelector(".error-text");
  box.textContent = message;
}

function clearErrors(form) {
  form.querySelectorAll(".is-invalid").forEach(function (el) {
    el.classList.remove("is-invalid");
  });
  form.querySelectorAll(".error-text").forEach(function (el) {
    el.textContent = "";
  });
}

function showMessage(form, text, type) {
  const box = form.querySelector(".form-message");
  box.textContent = text;
  box.className = "form-message show " + type; // type is "success" or "error"
}

// Returns true when all fields are valid
function validateForm(form) {
  clearErrors(form);
  let isValid = true;

  const name = form.elements["name"];
  const email = form.elements["email"];
  const phone = form.elements["phone"];
  const privacy = form.elements["privacy"];

  if (name.value.trim().length < 2) {
    showError(name, "Please enter your full name.");
    isValid = false;
  }

  // Simple email pattern: hello@example.com
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  }

  // Indian mobile number: 10 digits starting with 6, 7, 8 or 9
  if (!/^[6-9]\d{9}$/.test(phone.value.trim())) {
    showError(phone, "Please enter a valid 10-digit mobile number.");
    isValid = false;
  }

  if (!privacy.checked) {
    showError(privacy, "Please accept the Privacy Policy to continue.");
    isValid = false;
  }

  return isValid;
}

document.querySelectorAll(".enquiry-form").forEach(function (form) {
  form.addEventListener("submit", async function (event) {
    event.preventDefault(); // stop the page from reloading

    // Invalid: show errors and stop here so mail.js does NOT send the form
    if (!validateForm(form)) {
      event.stopImmediatePropagation();
      showMessage(
        form,
        "Please fix the highlighted fields and try again.",
        "error",
      );
      return;
    }

    // Valid: mail.js (EmailJS) sends it and redirects to thank-you.html.
    // Disable the button so it cannot be double-submitted.
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Sending...";
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = label;
    }, 6000);
  });

  // Clear old messages when the user starts typing again
  form.addEventListener("input", function () {
    form.querySelector(".form-message").classList.remove("show");
  });
});

// Reset the modal form every time the popup is closed
document
  .getElementById("enquiryModal")
  .addEventListener("hidden.bs.modal", function () {
    const form = this.querySelector("form");
    form.reset();
    clearErrors(form);
    form.querySelector(".form-message").classList.remove("show");
  });

/* ---------------------------------------------------------
   9. FOOTER "READ MORE / READ LESS"
   --------------------------------------------------------- */
const legalToggle = document.getElementById("legalToggle");
const legalMore = document.getElementById("legalMore");
const legalDots = document.querySelector(".legal-dots");

// Footer markup no longer has the Read more button, so only run if it exists
if (legalToggle && legalMore) {
  legalToggle.addEventListener("click", function () {
    const isOpen = legalToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      legalMore.style.maxHeight = "0";
      if (legalDots) legalDots.style.display = "inline";
      legalToggle.textContent = "Read more";
    } else {
      legalMore.style.maxHeight = legalMore.scrollHeight + "px";
      if (legalDots) legalDots.style.display = "none";
      legalToggle.textContent = "Read less";
    }
    legalToggle.setAttribute("aria-expanded", String(!isOpen));
  });
}

/* ---------------------------------------------------------
   10. FOOTER YEAR
   --------------------------------------------------------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
