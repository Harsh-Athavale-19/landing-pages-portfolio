// Toggle Content Button
function toggleContent(dotsId, moreTextId, btnId) {
  var dots = document.getElementById(dotsId);
  var moreText = document.getElementById(moreTextId);
  var btnText = document.getElementById(btnId);

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btnText.innerHTML = "Read More ...";
    moreText.style.display = "none";
  } else {
    dots.style.display = "none";
    btnText.innerHTML = "Read Less";
    moreText.style.display = "inline";
  }
}

// Popup Auto
$(window).ready(function () {
  setTimeout(function () {
    $("#popupModal").modal("show");
  }, 3000);
});

// ── Navbar scroll + progress bar ──
// var nav = document.getElementById("mainNav");
// window.addEventListener("scroll", function () {
//   nav.classList.toggle("scrolled", window.scrollY > 60);
//   var total = document.body.scrollHeight - window.innerHeight;
//   if (total > 0) {
//     document.getElementById("progress-bar").style.width =
//       (window.scrollY / total) * 100 + "%";
//   }
// });

window.addEventListener("scroll", function () {
  const navbar = document.getElementById("main-navbar");

  // Apply only for desktop
  if (window.innerWidth >= 992) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
});

// ── Counter animation ──
function animCount(el, target) {
  var start = 0;
  var isFloat = !Number.isInteger(target);
  var step = target / 55;
  var timer = setInterval(function () {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = isFloat ? start.toFixed(1) : Math.floor(start);
  }, 22);
}
var cObs = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll("[data-count]").forEach(function (el) {
        animCount(el, parseFloat(el.getAttribute("data-count")));
      });
      cObs.unobserve(e.target);
    });
  },
  { threshold: 0.3 },
);
document.querySelectorAll(".hl-section .row").forEach(function (r) {
  cObs.observe(r);
});
