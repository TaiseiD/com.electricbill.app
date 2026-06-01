function addBill() {
  const date = document.getElementById("date").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!date || !amount || amount <= 0) return;

  if (exists(date)) {
    alert("Only 1 bill per day allowed.");
    return;
  }

  bills.push({ date, amount });
  save();
  update();

  /* clear inputs after adding */
  document.getElementById("date").value = "";
  document.getElementById("amount").value = "";
}

function update() {
  const deriv = dailyDerivative();
  const accel = acceleration();
  const fcst = forecast();
  const r = risk();

  document.getElementById("dailyDeriv").innerText =
    "₱ " + deriv.toFixed(2) + " / day";

  /* BUG FIX: show sign on acceleration so user knows direction */
  document.getElementById("accel").innerText =
    (accel >= 0 ? "+" : "") + "₱ " + accel.toFixed(2) + " / mo²";

  document.getElementById("forecast").innerText = "₱ " + fcst.toFixed(2);

  /* BUG FIX: render risk as styled badge instead of plain text */
  const riskEl = document.getElementById("risk");
  let badgeClass = "risk-low";
  let label = "● LOW";

  if (r === "HIGH ⚠") {
    badgeClass = "risk-high";
    label = "▲ HIGH";
  } else if (r === "MEDIUM") {
    badgeClass = "risk-medium";
    label = "◆ MEDIUM";
  }

  riskEl.innerHTML = `<span class="risk-badge ${badgeClass}">${label}</span>`;

  drawCharts();
}

/* DARK MODE — also redraws charts so colors update */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
  drawCharts();
}

if (localStorage.getItem("dark") === "true") {
  document.body.classList.add("dark");
}

update();
