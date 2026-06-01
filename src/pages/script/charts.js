let lineChart;
let pieChart;

/* BUG FIX: generate enough colors for any number of months */
function pieColors(n) {
  const base = [
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#06b6d4",
    "#ef4444",
    "#84cc16",
    "#f97316",
  ];
  const colors = [];
  for (let i = 0; i < n; i++) {
    colors.push(base[i % base.length]);
  }
  return colors;
}

function chartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color:
            getComputedStyle(document.body).getPropertyValue("--text") ||
            "#1e293b",
          font: { family: "'Outfit', sans-serif", size: 12 },
        },
      },
    },
  };
}

function drawCharts() {
  const s = sorted();
  const m = monthly();
  const isDark = document.body.classList.contains("dark");
  const textColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";

  /* ── LINE CHART ── */
  const lineCanvas = document.getElementById("lineChart");
  const lineEmpty = document.getElementById("lineEmpty");

  if (lineChart) lineChart.destroy();

  /* BUG FIX: show empty state when no data */
  if (s.length === 0) {
    lineCanvas.style.display = "none";
    if (lineEmpty) lineEmpty.style.display = "flex";
  } else {
    lineCanvas.style.display = "block";
    if (lineEmpty) lineEmpty.style.display = "none";

    lineChart = new Chart(lineCanvas, {
      type: "line",
      data: {
        labels: s.map((x) => x.date),
        datasets: [
          {
            label: "Daily Bill (₱)",
            data: s.map((x) => x.amount),
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.08)",
            pointBackgroundColor: "#3b82f6",
            pointRadius: 4,
            pointHoverRadius: 6,
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        ...chartDefaults(),
        scales: {
          x: {
            ticks: {
              color: textColor,
              font: { family: "'Outfit', sans-serif", size: 11 },
            },
            grid: { color: gridColor },
          },
          y: {
            ticks: {
              color: textColor,
              font: { family: "'JetBrains Mono', monospace", size: 11 },
              callback: (v) => "₱" + v.toLocaleString(),
            },
            grid: { color: gridColor },
          },
        },
      },
    });
  }

  /* ── PIE CHART ── */
  const pieCanvas = document.getElementById("pieChart");
  const pieEmpty = document.getElementById("pieEmpty");

  if (pieChart) pieChart.destroy();

  if (m.length === 0) {
    pieCanvas.style.display = "none";
    if (pieEmpty) pieEmpty.style.display = "flex";
  } else {
    pieCanvas.style.display = "block";
    if (pieEmpty) pieEmpty.style.display = "none";

    /* BUG FIX: dynamic color array sized to actual data length */
    const colors = pieColors(m.length);

    pieChart = new Chart(pieCanvas, {
      type: "doughnut",
      data: {
        labels: m.map((x) => x.month),
        datasets: [
          {
            data: m.map((x) => x.total),
            backgroundColor: colors,
            borderWidth: 2,
            borderColor: isDark ? "#111827" : "#ffffff",
            hoverOffset: 8,
          },
        ],
      },
      options: {
        ...chartDefaults(),
        cutout: "62%",
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: textColor,
              font: { family: "'Outfit', sans-serif", size: 12 },
              padding: 16,
              usePointStyle: true,
              pointStyleWidth: 8,
            },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => " ₱" + ctx.parsed.toLocaleString(),
            },
          },
        },
      },
    });
  }
}
