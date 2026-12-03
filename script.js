
function requestDustbin(stationId) {
  if (typeof window.requestFirebaseDustbin === "function") {
    window.requestFirebaseDustbin(stationId);
  } else {
    alert("Firebase is still connecting. Please try again.");
  }
}

function detectStation() {
    const params = new URLSearchParams(window.location.search);
    const stationId = params.get("station");

    if (!stationId) return;

    const validStations = ["ST001", "ST002", "ST003", "ST004"];

    if (!validStations.includes(stationId)) return;

    const status = document.getElementById("status-" + stationId);

    if (status) {
        status.innerText = "Your Station Selected!";
    }
}

document.addEventListener("DOMContentLoaded", detectStation);
