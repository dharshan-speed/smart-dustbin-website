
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

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

const authReady = signInAnonymously(auth);

window.requestFirebaseDustbin = async function(stationId) {
  try {
    await authReady;

    await update(ref(database, "calls/" + stationId), {
      request: true,
      status: "CALL_REQUESTED",
      timestamp: Date.now()
    });

    alert("Dustbin call request sent!");
  } catch (error) {
    console.error(error);
    alert("Request failed: " + error.message);
  }
};

authReady.then(() => {
  onValue(ref(database, "dustbin"), (snapshot) => {
    const data = snapshot.val();

    if (!data) return;

    document.getElementById("bioWaste").innerText =
      (data.bioWaste ?? 45) + "%";

    document.getElementById("nonBioWaste").innerText =
      (data.nonBioWaste ?? 25) + "%";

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
