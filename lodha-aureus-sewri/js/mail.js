// Portfolio demo build: forms are non-functional on purpose.
// No data is collected, stored or sent anywhere.
document.addEventListener("DOMContentLoaded", function () {
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText =
      "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999999;background:#111;color:#fff;padding:12px 20px;border-radius:10px;font:500 14px system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)";
    document.body.appendChild(t);
    setTimeout(function () {
      t.remove();
    }, 1800);
  }
  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      toast("Demo only – no data is submitted");
      setTimeout(function () {
        window.location.href = "thank-you.html";
      }, 1200);
    });
  });
});
