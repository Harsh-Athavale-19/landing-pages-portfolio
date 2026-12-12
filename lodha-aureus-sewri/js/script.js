// // Toggle Content Button
// function toggleContent(dotsId, moreTextId, btnId) {
//   var dots = document.getElementById(dotsId);
//   var moreText = document.getElementById(moreTextId);
//   var btnText = document.getElementById(btnId);

//   if (dots.style.display === "none") {
//     dots.style.display = "inline";
//     btnText.innerHTML = "Read More ...";
//     moreText.style.display = "none";
//   } else {
//     dots.style.display = "none";
//     btnText.innerHTML = "Read Less";
//     moreText.style.display = "inline";
//   }
// }

/* =========================================================
   LODHA AUREUS SEWRI — PAGE BEHAVIOUR
   This file only handles page effects (animations, counters,
   gallery, etc). The actual "send email" logic lives in
   js/mail.js and is left untouched.

   Everything below runs after the page has loaded.
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 1. AOS (scroll reveal animations) ---------- */
  // AOS reads the data-aos="fade-up" attributes we added in the HTML.
  if (window.AOS) {
    AOS.init({
      duration: 700, // animation length in ms
      once: true, // only animate the first time an element scrolls into view
      offset: 80,
    });
  }

  /* ---------- 2. GLightbox (gallery pop-up viewer) ---------- */
  if (window.GLightbox) {
    GLightbox({ selector: ".glightbox" });
  }

  /* ---------- 3. Bootstrap carousel: pause the hero slideshow on hover ---------- */
  const heroCarouselEl = document.getElementById("heroCarousel");
  if (heroCarouselEl && window.bootstrap) {
    new bootstrap.Carousel(heroCarouselEl, {
      interval: 5000, // change slide every 5 seconds
      pause: "hover", // stop changing slides while the mouse is over it
    });
  }

  /* ---------- 4. Animated stat counters ---------- */
  // Every element with a "data-count" attribute counts up from 0 to that
  // number, but only once, and only after it has scrolled into view.
  const counters = document.querySelectorAll("[data-count]");

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const duration = 1400; // total animation time in ms
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target; // make sure it lands exactly on the target
      }
    }
    requestAnimationFrame(step);
  }

  if (counters.length) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target); // only run once per counter
          }
        });
      },
      { threshold: 0.6 },
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* ---------- 5. Ticker / marquee strip ---------- */
  // We duplicate the ticker content once so the CSS animation
  // (which slides it left by 50%) loops seamlessly with no gap.
  const tickerTrack = document.getElementById("tickerTrack");
  if (tickerTrack) {
    tickerTrack.innerHTML += tickerTrack.innerHTML;
  }

  /* ---------- 6. Footer "Read More" disclaimer toggle ---------- */
  const readMoreBtn = document.getElementById("readMoreBtn");
  const moreText = document.getElementById("more");
  const dots = document.getElementById("dots");

  if (readMoreBtn && moreText && dots) {
    readMoreBtn.addEventListener("click", function () {
      const isHidden =
        moreText.style.display === "none" || moreText.style.display === "";
      moreText.style.display = isHidden ? "inline" : "none";
      dots.style.display = isHidden ? "none" : "inline";
      readMoreBtn.textContent = isHidden ? "Read Less" : "Read More";
    });
  }

  /* ---------- 7. Mobile bottom action bar: hide on scroll down, show on scroll up ---------- */
  const actionBar = document.getElementById("mobileActionBar");
  if (actionBar) {
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", function () {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;

      if (scrollingDown && currentScrollY > 120) {
        actionBar.classList.add("hide-bar");
      } else {
        actionBar.classList.remove("hide-bar");
      }
      lastScrollY = currentScrollY;
    });
  }

  /* ---------- 8. Bootstrap-style validation styling ---------- */
  // Adds the red "was-validated" outline/messages when a form is submitted
  // with invalid fields. The actual email sending is handled in mail.js.
  // document.querySelectorAll("form.form-deco").forEach(function (form) {
  //   form.addEventListener("submit", function () {
  //     form.classList.add("was-validated");
  //   });
  // });
});


// Popup Auto
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    new bootstrap.Modal(document.getElementById("popupModal")).show();
  }, 3000);
});


// Key,Value,Mapped Parameter
// user_name,test lead,FirstName
// contact_number,+91 00000 00000,Phone
// user_email,hello@example.com,EmailAddress
// city,Thane,mx_City
// parent_city,Mumbai,mx_Custom_72
// source,Magickbricks,Source
// parent_source,Magickbricks,mx_Custom_89
// project_name,Ramky One Orbit,mx_Custom_69 & mx_Project_Name