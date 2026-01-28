function selectRole(role) {
  localStorage.setItem("userRole", role);

  if (role === "student") {
    window.location.href = "dashboard.html";
  }

  if (role === "senior") {
    window.location.href = "senior-dashboard.html";
  }
}


// dashboard buttons
function joinDiscussion() {
  window.location.href = "discussion.html";
}



const canvas = document.getElementById("whiteboard");

if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  let drawing = false;

  canvas.addEventListener("mousedown", () => drawing = true);
  canvas.addEventListener("mouseup", () => drawing = false);
  canvas.addEventListener("mouseleave", () => drawing = false);

  canvas.addEventListener("mousemove", draw);

  function draw(e) {
    if (!drawing) return;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  }
}

function goBack() {
  window.history.back();
}


const notif = document.querySelector(".notification");
const notifBox = document.getElementById("notifBox");

if (notif && notifBox) {
  notif.addEventListener("click", () => {
    notifBox.style.display =
      notifBox.style.display === "block" ? "none" : "block";
  });
}

function goAskSeniors() {
  window.location.href = "ask-seniors.html";
}

function goSessions() {
  window.location.href = "shedule.html";
}


function goClearedDoubts() {
  window.location.href = "cleared.html";
}


function goAskSeniors() {
  window.location.href = "ask-seniors.html";
}
