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

/* ── SKY CANVAS (stars + plane trails) ── */
const canvas = document.getElementById("sky-canvas");
const ctx = canvas.getContext("2d");
let W,
  H,
  stars = [],
  time = 0;
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
for (let i = 0; i < 200; i++)
  stars.push({
    x: Math.random() * 2000,
    y: Math.random() * 1200,
    r: Math.random() * 1.5 + 0.3,
    op: Math.random() * 0.6 + 0.1,
    tw: Math.random() * 2 + 1,
    twoff: Math.random() * Math.PI * 2,
  });
function drawSky() {
  ctx.clearRect(0, 0, W, H);
  time += 0.016;
  stars.forEach((s) => {
    const op =
      s.op * (0.5 + 0.5 * Math.sin((time / s.tw) * Math.PI * 2 + s.twoff));
    ctx.beginPath();
    ctx.arc(s.x % W, s.y % H, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,230,255,${op})`;
    ctx.fill();
  });
  requestAnimationFrame(drawSky);
}
drawSky();

/* ── NAV LIGHT BLINK ── */
const nl1 = document.getElementById("nl1");
const nl2 = document.getElementById("nl2");
const nl3 = document.getElementById("nl3");
let nlState = true;
setInterval(() => {
  nlState = !nlState;
  if (nl1) nl1.style.opacity = nlState ? 1 : 0;
}, 700);
let nlState2 = false;
setInterval(() => {
  nlState2 = !nlState2;
  if (nl2) nl2.style.opacity = nlState2 ? 1 : 0;
}, 900);
let nlState3 = true;
setInterval(() => {
  nlState3 = !nlState3;
  if (nl3) nl3.style.opacity = nlState3 ? 1 : 0;
}, 400);

// Populate Modal with Project Data

const modal = document.getElementById("popupModal");

modal.addEventListener("shown.bs.modal", function (event) {
  const button = event.relatedTarget;

  // ✅ Scope inside modal ONLY
  const projectNameInput = modal.querySelector('[name="project_name"]');
  const projectIdInput = modal.querySelector('[name="project_id"]');
  const leadModalLabel = modal.querySelector("#leadModalLabel");

  let projectName = "Delta Terminal";
  let projectId = "452066";

  if (button) {
    const btnProjectName = button.getAttribute("data-project-name");
    const btnProjectId = button.getAttribute("data-project-id");

    if (btnProjectName) projectName = btnProjectName;
    if (btnProjectId) projectId = btnProjectId;
  }

  // ✅ Now it updates ONLY modal inputs
  projectNameInput.value = projectName;
  projectIdInput.value = projectId;

  leadModalLabel.textContent = `Book a Site Visit for ${projectName}`;

  console.log("Modal Set:", projectName, projectId);
});
