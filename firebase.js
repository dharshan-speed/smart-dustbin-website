
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getDatabase,
  ref,
  update,
  onValue
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBgdrYgKjLW1LOL0M1B-2eBz8vUZZygm-M",
  authDomain: "smart-dustbin-system-d8286.firebaseapp.com",
  databaseURL: "https://smart-dustbin-system-d8286-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smart-dustbin-system-d8286",
  storageBucket: "smart-dustbin-system-d8286.firebasestorage.app",
  messagingSenderId: "216934184374",
  appId: "1:216934184374:web:a900d0399fda4df806fd17"
};

// Firebase initialization
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

// Anonymous authentication
const authReady = signInAnonymously(auth);

// Station request function
window.requestFirebaseDustbin = async function(stationId) {
  try {
    await authReady;

    const validStations = ["ST001", "ST002", "ST003", "ST004"];

    if (!validStations.includes(stationId)) {
      throw new Error("Invalid station ID");
    }

    // Save station call history
    await update(ref(database, "calls/" + stationId), {
      request: true,
      status: "CALL_REQUESTED",
      timestamp: Date.now()
    });
 console.log("COMMAND SENT:", "GO:" + stationId);
    // Send command to ESP32
    await update(ref(database, "dustbin"), {
      command: "GO:" + stationId,
      robotStatus: "CALL_RECEIVED"
    });

    alert("Dustbin call request sent to " + stationId);

  } catch (error) {
    console.error("Request error:", error);
    alert("Request failed: " + error.message);
  }
};

// Live dashboard update
authReady.then(() => {

  onValue(ref(database, "dustbin"), (snapshot) => {

    const data = snapshot.val();

    if (!data) return;

    const bio = data.bioWaste ?? 45;
    const nonBio = data.nonBioWaste ?? 25;

    document.getElementById("bioWaste").innerText =
      bio + "%";

    document.getElementById("nonBioWaste").innerText =
      nonBio + "%";

    // Battery
    const batteryLevel = data.battery ?? 85;

    document.getElementById("battery").innerText =
      batteryLevel + "%";

    document.getElementById("batteryStatus").innerText =
      batteryLevel <= 20 ? "Low Battery ⚠️" :
      batteryLevel <= 40 ? "Battery Medium" :
      "Battery Good";

    // Robot status
    const robotStates = {
      "AT_BASE": "🟢 AT BASE",
      "CALL_RECEIVED": "📞 CALL RECEIVED",
      "MOVING": "🔵 MOVING",
      "ARRIVED": "🟠 ARRIVED",
      "RETURNING": "↩️ RETURNING",
      "ERROR": "🔴 ERROR"
    };

    const currentStatus = data.robotStatus ?? "AT_BASE";

    document.getElementById("robotStatus").innerText =
      robotStates[currentStatus] ?? currentStatus;

    const robotIcons = {
      "AT_BASE": "🟢",
      "CALL_RECEIVED": "📞",
      "MOVING": "🚗",
      "ARRIVED": "📍",
      "RETURNING": "↩️",
      "ERROR": "🔴",
      "RECOVERING": "🛠️"
    };

    document.getElementById("robotIcon").innerText =
      robotIcons[currentStatus] ?? "⚪";

    // Waste status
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

  });

}).catch((error) => {
  console.error("Dashboard connection error:", error);
});
