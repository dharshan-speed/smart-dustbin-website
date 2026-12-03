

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

authReady.then(() => {
  onValue(ref(database, "dustbin"), (snapshot) => {
    const data = snapshot.val();

    if (!data) return;

    document.getElementById("bioWaste").innerText =
      (data.bioWaste ?? 45) + "%";

    document.getElementById("nonBioWaste").innerText =
      (data.nonBioWaste ?? 25) + "%";
const bio = data.bioWaste ?? 45;
const nonBio = data.nonBioWaste ?? 25;

function getWasteStatus(level) {
  if (level >= 100) return "Critical";
  if (level >= 90) return "Full Alert";
  if (level >= 75) return "Almost Full";
  if (level >= 50) return "Half Full";
  return "Normal";
}

document.getElementById("bioStatus").innerText =
  getWasteStatus(bio);

document.getElementById("nonBioStatus").innerText =
  getWasteStatus(nonBio);
    document.getElementById("battery").innerText =
      (data.battery ?? 85) + "%";

    document.getElementById("robotStatus").innerText =
      data.robotStatus ?? "At Base Station";

    document.getElementById("robotIcon").innerText =
      data.robotStatus === "AT_BASE" ? "🟢" : "🟡";
  });
}).catch((error) => {
  console.error("Dashboard connection error:", error);
});

document.addEventListener("DOMContentLoaded", detectStation);
