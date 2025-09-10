function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  //add am pm
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 → 12

  // Add leading zero if < 10
  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  // Format: HH:MM:SS AM/PM
  const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;

  document.getElementById("clock").textContent = timeString;
}

// Run immediately, then every second
updateClock();
setInterval(updateClock, 1000);
