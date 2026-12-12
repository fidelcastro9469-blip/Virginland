
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Building Manager</title>

<style>
:root {
  --black:#0b0b0b;
  --panel:#171717;
  --gold:#d6ad55;
  --lightgold:#f1d58e;
  --white:#f7f7f7;
  --muted:#aaa;
  --border:#594723;
}
* { box-sizing:border-box; }
body {
  margin:0;
  background:var(--black);
  color:var(--white);
  font-family:Arial,sans-serif;
}
header {
  background:#101010;
  border-bottom:1px solid var(--border);
  padding:20px 14px;
  text-align:center;
}
.brand {
  color:var(--gold);
  font-size:25px;
  font-weight:800;
  letter-spacing:2px;
}
.tagline {
  color:var(--muted);
  font-size:12px;
  margin-top:7px;
}
nav {
  display:flex;
  justify-content:center;
  gap:8px;
  flex-wrap:wrap;
  margin-top:18px;
}
button {
  background:var(--gold);
  color:#111;
  border:0;
  border-radius:6px;
  padding:12px 16px;
  font-weight:bold;
  cursor:pointer;
}
button.secondary {
  background:transparent;
  color:var(--gold);
  border:1px solid var(--gold);
}
button:disabled {
  opacity:.55;
  cursor:not-allowed;
}
main {
  max-width:950px;
  margin:35px auto;
  padding:15px;
}
.page { display:none; }
.page.active { display:block; }
.hero {
  text-align:center;
  padding:45px 15px;
}
h1,h2,h3 { color:var(--gold); }
.hero h1 {
  font-size:36px;
  line-height:1.2;
}
.hero p {
  color:var(--muted);
  line-height:1.7;
}
.cards {
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
  gap:15px;
  margin-top:30px;
}
.card,.panel {
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:12px;
  padding:22px;
}
.card {
  text-align:center;
}
.card .symbol {
  font-size:32px;
  color:var(--gold);
}
.card p {
  color:var(--muted);
  line-height:1.5;
  font-size:14px;
}
.panel {
  max-width:480px;
  margin:auto;
}
label {
  display:block;
  margin-top:15px;
  margin-bottom:7px;
  color:var(--lightgold);
}
input,select {
  width:100%;
  padding:14px;
  border-radius:6px;
  border:1px solid #555;
  background:#101010;
  color:white;
  font-size:16px;
}
.full {
  width:100%;
  margin-top:20px;
}
.message {
  margin-top:15px;
  padding:12px;
  border-radius:6px;
  overflow-wrap:anywhere;
  display:none;
}
.error {
  display:block;
  background:#491b1b;
  color:#ffd5d5;
}
.success {
  display:block;
  background:#173d25;
  color:#c8f5d5;
}
footer {
  text-align:center;
  padding:25px;
  border-top:1px solid var(--border);
  color:var(--muted);
  font-size:13px;
}
.small {
  color:var(--muted);
  font-size:13px;
  text-align:center;
  margin-top:17px;
}
.link {
  color:var(--gold);
  cursor:pointer;
  text-decoration:underline;
}
.dashboard-stat {
  background:#101010;
  border:1px solid var(--border);
  border-radius:8px;
  padding:15px;
  margin:12px 0;
}
</style>
</head>

<body>

<header>
  <div class="brand">BUILDING MANAGER</div>
  <div class="tagline">PREMIUM PROPERTY MANAGEMENT</div>
  <nav>
    <button class="secondary" id="homeNav">HOME</button>
    <button class="secondary" id="adminNav">ADMIN</button>
    <button class="secondary" id="landlordNav">LANDLORD</button>
    <button class="secondary" id="tenantNav">TENANT</button>
  </nav>
</header>

<main>

<section id="homePage" class="page active">
  <div class="hero">
    <h1>Manage Properties With Confidence</h1>
    <p>
      A smarter way to manage buildings, apartments,
      tenants, rent and utility records.
    </p>
    <button id="startLandlord">LANDLORD LOGIN</button>
    <button class="secondary" id="startTenant">TENANT LOGIN</button>
  </div>

  <div class="cards">
    <div class="card">
      <div class="symbol">⌂</div>
      <h3>Property Management</h3>
      <p>Organize buildings and apartments.</p>
    </div>
    <div class="card">
      <div class="symbol">♙</div>
      <h3>Tenant Management</h3>
      <p>Manage tenant accounts and assignments.</p>
    </div>
    <div class="card">
      <div class="symbol">₦</div>
      <h3>Rent Tracking</h3>
      <p>Track rent records and outstanding balances.</p>
    </div>
    <div class="card">
      <div class="symbol">⚡</div>
      <h3>Utility Management</h3>
      <p>Organize water and electricity bills.</p>
    </div>
  </div>
</section>

<section id="adminPage" class="page">
  <div class="panel">
    <h2>Administrator Login</h2>
    <p>Restricted access for authorized administrators.</p>
    <form id="adminForm">
      <label>Email</label>
      <input id="adminEmail" type="email" required>
      <label>Password</label>
      <input id="adminPassword" type="password" required>
      <button class="full" type="submit">ADMIN LOGIN</button>
    </form>
    <div id="adminMessage" class="message"></div>
  </div>
</section>

<section id="landlordPage" class="page">
  <div class="panel">
    <h2>Landlord Login</h2>
    <form id="landlordForm">
      <label>Email Address</label>
      <input id="landlordEmail" type="email" required>
      <label>Password</label>
      <input id="landlordPassword" type="password" required>
      <button class="full" type="submit">LANDLORD LOGIN</button>
    </form>
    <div id="landlordMessage" class="message"></div>
  </div>
</section>

<section id="tenantPage" class="page">
  <div class="panel">
    <h2>Tenant Login</h2>
    <form id="tenantForm">
      <label>Email Address</label>
      <input id="tenantEmail" type="email" required>
      <label>Password</label>
      <input id="tenantPassword" type="password" required>
      <button class="full" type="submit">TENANT LOGIN</button>
    </form>
    <div id="tenantMessage" class="message"></div>
    <p class="small">
      New tenant?
      <span class="link" id="openRegister">Create an account</span>
    </p>
  </div>
</section>


<style>
#dashboardPage .bm-shell {
  background: #101015;
  color: #f7f4ed;
  padding: 22px;
  border: 1px solid #39301e;
  border-radius: 20px;
  max-width: 1100px;
  margin: 15px auto;
  font-family: Arial, sans-serif;
}

#dashboardPage .bm-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 25px;
}

#dashboardPage .bm-eyebrow {
  color: #d6ae52;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
}

#dashboardPage .bm-heading h2 {
  color: #e2bd68;
  font-size: 27px;
  margin: 8px 0;
}

#dashboardPage .bm-subtitle {
  color: #aaa6a0;
  font-size: 14px;
}

#dashboardPage .bm-section-title {
  color: #e2bd68;
  margin: 28px 0 15px;
  font-size: 17px;
}

#dashboardPage .bm-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
}

#dashboardPage .bm-card {
  background: #1b1b22;
  border: 1px solid #39332a;
  border-radius: 15px;
  padding: 19px;
  min-width: 0;
}

#dashboardPage .bm-card .bm-icon {
  font-size: 25px;
}

#dashboardPage .bm-card h3 {
  color: #c9c4ba;
  font-size: 14px;
  margin: 13px 0 8px;
}

#dashboardPage .bm-card p {
  color: #e5bf68;
  font-size: 16px;
  font-weight: bold;
  overflow-wrap: anywhere;
}

#dashboardPage .bm-profile {
  background: #1b1b22;
  border: 1px solid #39332a;
  padding: 18px;
  border-radius: 15px;
  margin-top: 14px;
}

#dashboardPage .bm-profile p {
  color: #d4d0c8;
  font-size: 14px;
  overflow-wrap: anywhere;
}

#dashboardPage .bm-history {
  background: #1b1b22;
  border: 1px solid #39332a;
  border-radius: 15px;
  padding: 20px;
  color: #d4d0c8;
  font-size: 14px;
}

#dashboardPage #logoutButton {
  background: #d5ad53;
  color: #151515;
  border: none;
  border-radius: 10px;
  padding: 14px;
  font-weight: bold;
  margin-top: 25px;
  cursor: pointer;
}

#dashboardPage #logoutButton:hover {
  background: #f0ce7d;
}

@media (max-width: 650px) {
  #dashboardPage .bm-shell {
    padding: 15px;
  }

  #dashboardPage .bm-grid {
    grid-template-columns: 1fr;
  }

  #dashboardPage .bm-heading h2 {
    font-size: 23px;
  }
}
</style>

<section id="dashboardPage" class="page">
  <div class="bm-shell">

    <div class="bm-heading">
      <div>
        <div class="bm-eyebrow">BUILDING MANAGER</div>
        <h2 id="dashboardTitle">Tenant Dashboard</h2>
        <p class="bm-subtitle" id="dashboardWelcome">
          Welcome to your personal property account.
        </p>
      </div>
      <div>🏢</div>
    </div>

    <h3 class="bm-section-title">My Financial Overview</h3>

    <div class="bm-grid">

      <div class="bm-card">
        <div class="bm-icon">🏠</div>
        <h3>RENT BALANCE</h3>
        <p id="tenantRentBalance">Awaiting billing data</p>
      </div>

      <div class="bm-card">
        <div class="bm-icon">💧</div>
        <h3>WATER BILL</h3>
        <p id="tenantWaterBill">Awaiting billing data</p>
      </div>

      <div class="bm-card">
        <div class="bm-icon">⚡</div>
        <h3>ELECTRICITY BILL</h3>
        <p id="tenantElectricityBill">Awaiting billing data</p>
      </div>

    </div>

    <h3 class="bm-section-title">My Account</h3>

    <div class="bm-profile">
      <p><strong>📧 Email:</strong></p>
      <div id="dashboardEmail"></div>

      <p><strong>👤 Account Type:</strong></p>
      <div id="dashboardRole"></div>
    </div>

    <h3 class="bm-section-title">Payment History</h3>

    <div class="bm-history">
      <div id="tenantPaymentHistory">
        Your rent and utility payment records will appear here
        once your landlord adds them.
      </div>
    </div>

    <h3 class="bm-section-title">My Billing Services</h3>

    <div class="bm-grid">

      <div class="bm-card">
        <div class="bm-icon">🏠</div>
        <h3>Rent Records</h3>
        <p>View your rent records and balances.</p>
      </div>

      <div class="bm-card">
        <div class="bm-icon">💧</div>
        <h3>Water Records</h3>
        <p>View your water bills and payments.</p>
      </div>

      <div class="bm-card">
        <div class="bm-icon">⚡</div>
        <h3>Electricity Records</h3>
        <p>View your electricity bills and payments.</p>
      </div>

    </div>

    <button id="logoutButton" class="full">
      LOG OUT
    </button>

  </div>
</section>



<section id="dashboardPage" class="page">
  <div class="panel">
    <h2 id="dashboardTitle">Tenant Dashboard</h2>
    <p id="dashboardWelcome">Welcome to your account</p>

    <h3>My Account</h3>
    <div class="dashboard-stat" id="dashboardEmail"></div>
    <div class="dashboard-stat" id="dashboardRole"></div>

    <h3>My Payments Overview</h3>

    <div class="dashboard-stat">
      <strong>Rent Balance</strong>
      <p id="tenantRentBalance">Not loaded yet</p>
    </div>

    <div class="dashboard-stat">
      <strong>Water Bill</strong>
      <p id="tenantWaterBill">Not loaded yet</p>
    </div>

    <div class="dashboard-stat">
      <strong>Electricity Bill</strong>
      <p id="tenantElectricityBill">Not loaded yet</p>
    </div>

    <h3>Payment History</h3>

    <div class="dashboard-stat">
      <p id="tenantPaymentHistory">
        Your payment records will appear here.
      </p>
    </div>

    <h3>My Bills</h3>

    <div class="dashboard-stat">
      <strong>Water Payments</strong>
      <p>View your water billing records here.</p>
    </div>

    <div class="dashboard-stat">
      <strong>Electricity Payments</strong>
      <p>View your electricity billing records here.</p>
    </div>

    <button id="logoutButton" class="full">
      LOG OUT
    </button>
  </div>
</section>


</main>

<footer>
  © 2026 Building Manager | Premium Property Management
</footer>

<script type="module">
import { initializeApp }
from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAzxrZU9Sv3lg2IIqduAS0ibkBtPBthZoA",
  authDomain: "virginland-d94d7.firebaseapp.com",
  projectId: "virginland-d94d7",
  storageBucket: "virginland-d94d7.firebasestorage.app",
  messagingSenderId: "968181900591",
  appId: "1:968181900591:web:323c64ca5267bbf244adda",
  measurementId: "G-ZCF88WNR3Z"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const pageIds = [
  "homePage", "adminPage", "landlordPage",
  "tenantPage", "registerPage", "dashboardPage"
];

function showPage(id) {
  pageIds.forEach(page => {
    document.getElementById(page).classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

function message(id, text, type = "error") {
  const box = document.getElementById(id);
  box.className = "message " + type;
  box.textContent = text;
}

function errorText(error) {
  const known = {
    "auth/email-already-in-use": "This email is already registered. Please log in.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Password must contain at least 6 characters.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/network-request-failed": "Check your internet connection.",
    "permission-denied": "Firestore denied access. Check database rules."
  };
  return known[error.code] || error.message || "Something went wrong.";
}

document.getElementById("homeNav").onclick = () => showPage("homePage");
document.getElementById("adminNav").onclick = () => showPage("adminPage");
document.getElementById("landlordNav").onclick = () => showPage("landlordPage");
document.getElementById("tenantNav").onclick = () => showPage("tenantPage");
document.getElementById("startLandlord").onclick = () => showPage("landlordPage");
document.getElementById("startTenant").onclick = () => showPage("tenantPage");
document.getElementById("openRegister").onclick = () => showPage("registerPage");

async function login(email, password, expectedRole, messageId) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;
    const snap = await getDoc(doc(db, "users", user.uid));

    if (!snap.exists()) {
      await signOut(auth);
      throw new Error("Your user profile was not found. Contact the administrator.");
    }

    const profile = snap.data();

    if (profile.role !== expectedRole) {
      await signOut(auth);
      throw new Error("This account is not authorized for this portal.");
    }

    document.getElementById("dashboardTitle").textContent =
      expectedRole.toUpperCase() + " DASHBOARD";
    document.getElementById("dashboardWelcome").textContent =
      "Welcome, " + (profile.name || "User");
    document.getElementById("dashboardEmail").textContent =
      "Email: " + user.email;
    document.getElementById("dashboardRole").textContent =
      "Account type: " + expectedRole;

    showPage("dashboardPage");
  } catch (error) {
    message(messageId, errorText(error));
  }
}

document.getElementById("tenantForm").onsubmit = async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  message("tenantMessage", "Checking account...", "success");
  await login(
    document.getElementById("tenantEmail").value.trim(),
    document.getElementById("tenantPassword").value,
    "tenant",
    "tenantMessage"
  );
  button.disabled = false;
};

document.getElementById("landlordForm").onsubmit = async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  message("landlordMessage", "Checking account...", "success");
  await login(
    document.getElementById("landlordEmail").value.trim(),
    document.getElementById("landlordPassword").value,
    "landlord",
    "landlordMessage"
  );
  button.disabled = false;
};

document.getElementById("adminForm").onsubmit = async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  message("adminMessage", "Checking administrator access...", "success");
  await login(
    document.getElementById("adminEmail").value.trim(),
    document.getElementById("adminPassword").value,
    "admin",
    "adminMessage"
  );
  button.disabled = false;
};

document.getElementById("registerForm").onsubmit = async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  message("registerMessage", "Creating tenant account...", "success");

  try {
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = 
document.getElementById("registerForm").onsubmit = async event => {
  event.preventDefault();

  const button = event.submitter;
  button.disabled = true;

  message("registerMessage", "Creating tenant account...", "success");

  try {
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await setDoc(doc(db, "users", result.user.uid), {
      name: name,
      email: result.user.email,
      role: "tenant",
      createdAt: serverTimestamp()
    });

    const profileCheck = await getDoc(
      doc(db, "users", result.user.uid)
    );

    if (!profileCheck.exists()) {
      throw new Error("Tenant profile was not saved.");
    }

    await signOut(auth);

    message(
      "registerMessage",
      "Tenant account and profile created successfully!",
      "success"
    );

    document.getElementById("registerForm").reset();

  } catch (error) {
    console.error("Tenant registration error:", error);

    message(
      "registerMessage",
      "Registration problem: " + error.code + " - " + error.message,
      "error"
    );

  } finally {
    button.disabled = false;
  }
};
  

    await signOut(auth);

    message(
      "registerMessage",
      "Tenant account created successfully. You can now log in.",
      "success"
    );
    document.getElementById("registerForm").reset();

  } catch (error) {
    message("registerMessage", errorText(error));
  } finally {
    button.disabled = false;
  }
};

document.getElementById("logoutButton").onclick = async () => {
  try {
    await signOut(auth);
    showPage("homePage");
  } catch (error) {
    alert(errorText(error));
  }
};

console.log("Building Manager Firebase app loaded.");
</script>

</body>
</html>
