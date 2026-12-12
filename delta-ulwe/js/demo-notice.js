/* Demo notice popup - portfolio copy by Harsh Athavale.
   Shows once per browser tab session, on the first page that is loaded. */
(function () {
  "use strict";
  var KEY = "hdnDemoNoticeSeen";

  try {
    if (window.sessionStorage.getItem(KEY)) return;
  } catch (e) {
    /* storage blocked: just show the notice */
  }

  function build() {
    var previousFocus = document.activeElement;
    var previousOverflow = document.body.style.overflow;

    var overlay = document.createElement("div");
    overlay.className = "hdn-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "hdn-title");
    overlay.innerHTML =
      '<div class="hdn-box">' +
      '<button type="button" class="hdn-x" aria-label="Close notice">&times;</button>' +
      '<span class="hdn-badge">Demo copy</span>' +
      '<h2 class="hdn-title" id="hdn-title">This is not an actual landing page</h2>' +
      '<p class="hdn-text">This page is a copy made by <strong>Harsh Athavale</strong> as a work sample for his portfolio website. It is not operated by or affiliated with the developer, and it is not an advertisement or an offer for sale.</p>' +
      '<p class="hdn-text">Phone numbers, e-mail addresses, RERA numbers, addresses and the enquiry form are placeholders. Nothing you enter is collected, stored or sent.</p>' +
      '<div class="hdn-actions"><button type="button" class="hdn-ok">I understand, continue</button></div>' +
      "</div>";

    var ok = overlay.querySelector(".hdn-ok");
    var x = overlay.querySelector(".hdn-x");

    function close() {
      try {
        window.sessionStorage.setItem(KEY, "1");
      } catch (e) {}
      document.removeEventListener("keydown", onKey, true);
      overlay.classList.remove("hdn-show");
      document.body.style.overflow = previousOverflow;
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 260);
      if (previousFocus && previousFocus.focus) {
        try {
          previousFocus.focus();
        } catch (e) {}
      }
    }

    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "Tab") {
        /* keep keyboard focus inside the notice */
        var first = x;
        var last = ok;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    ok.addEventListener("click", close);
    x.addEventListener("click", close);
    document.addEventListener("keydown", onKey, true);

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    /* next frame so the fade-in transition runs */
    requestAnimationFrame(function () {
      overlay.classList.add("hdn-show");
      ok.focus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
