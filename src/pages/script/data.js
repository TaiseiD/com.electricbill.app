let bills = JSON.parse(localStorage.getItem("bills")) || [];

function save() {
  localStorage.setItem("bills", JSON.stringify(bills));
}

function exists(date) {
  return bills.some((b) => b.date === date);
}
