
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0b0b">
  <title>Building Manager</title>
  <style>
    :root {
      --black:#0b0b0b; --panel:#171717; --panel2:#202020;
      --gold:#d6ad55; --lightgold:#f1d58e; --white:#f7f7f7;
      --muted:#aaa; --border:#594723; --green:#2c9b62;
      --red:#bd5555; --blue:#668ecb;
    }
    * { box-sizing:border-box; }
    body { margin:0; background:var(--black); color:var(--white); font-family:Arial,sans-serif; }
    header { background:#101010; border-bottom:1px solid var(--border); padding:18px 14px; text-align:center; }
    .brand { color:var(--gold); font-size:clamp(21px,4vw,27px); font-weight:800; letter-spacing:2px; }
    .tagline { color:var(--muted); font-size:11px; margin-top:7px; letter-spacing:1px; }
    nav { display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:17px; }
    button { background:var(--gold); color:#111; border:0; border-radius:8px; padding:12px 16px; font-weight:bold; cursor:pointer; }
    button.secondary { background:transparent; color:var(--gold); border:1px solid var(--gold); }
    button.danger { background:#4a2222; color:#ffe0e0; border:1px solid #8d4141; }
    button:disabled { opacity:.55; cursor:not-allowed; }
    button:hover { filter:brightness(1.08); }
    main { max-width:1120px; min-height:65vh; margin:28px auto; padding:14px; }
    .page { display:none; }
    .page.active { display:block; }
    .hero { text-align:center; padding:42px 15px 30px; }
    h1,h2,h3 { color:var(--gold); }
    .hero h1 { font-size:clamp(29px,5vw,42px); line-height:1.15; }
    .hero p { max-width:650px; margin:14px auto 22px; color:var(--muted); line-height:1.7; }
    .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:15px; margin-top:25px; }
    .card,.panel,.dash-card { background:var(--panel); border:1px solid var(--border); border-radius:15px; padding:20px; }
    .card { text-align:center; }
    .symbol,.dash-icon { font-size:30px; color:var(--gold); }
    .card p,.muted { color:var(--muted); line-height:1.55; font-size:14px; }
    .panel { max-width:500px; margin:20px auto; }
    .panel.wide { max-width:760px; }
    label { display:block; margin:14px 0 7px; color:var(--lightgold); font-size:14px; }
    input,select,textarea { width:100%; padding:13px; border-radius:8px; border:1px solid #555; background:#101010; color:white; font-size:16px; }
    textarea { min-height:75px; resize:vertical; }
    input:focus,select:focus,textarea:focus { outline:2px solid var(--gold); border-color:var(--gold); }
    .full { width:100%; margin-top:18px; }
    .message { margin-top:13px; padding:12px; border-radius:8px; overflow-wrap:anywhere; display:none; font-size:14px; }
    .message.error { display:block; background:#491b1b; color:#ffd5d5; }
    .message.success { display:block; background:#173d25; color:#c8f5d5; }
    .message.info { display:block; background:#1d2c42; color:#d8e8ff; }
    .small { color:var(--muted); font-size:13px; text-align:center; margin-top:16px; }
    .link { color:var(--gold); cursor:pointer; text-decoration:underline; }
    .dash-shell { max-width:1100px; margin:10px auto; background:#101015; border:1px solid #39301e; border-radius:20px; padding:22px; }
    .dash-head { display:flex; align-items:center; justify-content:space-between; gap:15px; flex-wrap:wrap; margin-bottom:24px; }
    .eyebrow { color:var(--gold); font-size:11px; font-weight:bold; letter-spacing:2px; }
    .dash-head h2 { margin:8px 0; font-size:clamp(23px,4vw,30px); }
    .dash-subtitle { color:var(--muted); font-size:14px; margin:0; }
    .section-title { color:var(--lightgold); font-size:17px; margin:26px 0 13px; }
    .stat-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; }
    .stat-card { background:#1b1b22; border:1px solid #39332a; border-radius:14px; padding:17px; min-width:0; }
    .stat-card h3 { color:#c9c4ba; font-size:12px; letter-spacing:.7px; margin:10px 0 7px; }
    .stat-card .amount { color:#e5bf68; font-size:clamp(17px,3vw,22px); font-weight:bold; overflow-wrap:anywhere; margin:0; }
    .profile-box,.content-box { background:#1b1b22; border:1px solid #39332a; border-radius:14px; padding:17px; }
    .profile-box p { color:#d4d0c8; font-size:14px; overflow-wrap:anywhere; margin:8px 0; }
    .content-box { color:#d4d0c8; font-size:14px; }
    .bill-row,.user-row { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:13px 0; border-bottom:1px solid #39332a; }
    .bill-row:last-child,.user-row:last-child { border-bottom:0; }
    .bill-main { min-width:0; flex:1; }
    .bill-main strong,.user-row strong { color:#f3e5c2; }
    .bill-main small,.user-row small { display:block; color:var(--muted); margin-top:5px; overflow-wrap:anywhere; }
    .status { display:inline-block; border-radius:20px; padding:5px 9px; font-size:11px; font-weight:bold; text-transform:uppercase; }
    .status.paid { background:#173d25; color:#c8f5d5; }
    .status.pending { background:#3f3218; color:#ffe2a0; }
    .status.overdue { background:#491b1b; color:#ffd5d5; }
    .empty { color:var(--muted); padding:12px 0; line-height:1.55; }
    .form-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 14px; }
    .form-actions { display:flex; gap:9px; flex-wrap:wrap; }
    .form-actions button { flex:1; }
    .mini-note { color:var(--muted); font-size:12px; line-height:1.5; margin-top:10px; }
    .logout { margin-top:24px; }
    footer { text-align:center; padding:24px 14px; border-top:1px solid var(--border); color:var(--muted); font-size:13px; }
    @media(max-width:680px) {
      main { margin:17px auto; padding:10px; }
      .dash-shell { padding:15px; }
      .stat-grid { grid-template-columns:1fr; }
      .form-grid { grid-template-columns:1fr; }
      nav button { padding:10px 12px; font-size:12px; }
      .bill-row button { width:100%; }
    }
  </style>
</head>
<body>
<header>
  <div class="brand">BUILDING MANAGER</div>
  <div class="tagline">PREMIUM PROPERTY MANAGEMENT</div>
  <nav aria-label="Main navigation">
    <button class="secondary" id="homeNav" type="button">HOME</button>
    <button class="secondary" id="adminNav" type="button">ADMIN</button>
    <button class="secondary" id="landlordNav" type="button">LANDLORD</button>
    <button class="secondary" id="tenantNav" type="button">TENANT</button>
  </nav>
</header>

<main>
  <section id="homePage" class="page active">
    <div class="hero">
      <div class="eyebrow">SMART PROPERTY MANAGEMENT</div>
      <h1>Manage Properties With Confidence</h1>
      <p>A smarter way to manage buildings, apartments, tenants, rent and utility records — all in one place.</p>
      <div class="form-actions" style="max-width:430px;margin:0 auto">
        <button id="startLandlord" type="button">LANDLORD LOGIN</button>
        <button class="secondary" id="startTenant" type="button">TENANT LOGIN</button>
      </div>
    </div>
    <div class="cards">
      <div class="card"><div class="symbol">⌂</div><h3>Property Management</h3><p>Keep building and apartment records organized.</p></div>
      <div class="card"><div class="symbol">♙</div><h3>Tenant Management</h3><p>Manage tenant accounts and assignments.</p></div>
      <div class="card"><div class="symbol">KSh</div><h3>Rent Tracking</h3><p>Track rent bills, paid amounts and balances.</p></div>
      <div class="card"><div class="symbol">⚡</div><h3>Utility Management</h3><p>Organize water and electricity bills.</p></div>
    </div>
  </section>

  <section id="adminPage" class="page">
    <div class="panel">
      <h2>Administrator Login</h2>
      <p class="muted">Restricted access for authorized administrators.</p>
      <form id="adminForm">
        <label for="adminEmail">Email</label><input id="adminEmail" type="email" autocomplete="username" required>
        <label for="adminPassword">Password</label><input id="adminPassword" type="password" autocomplete="current-password" required>
        <button class="full" type="submit">ADMIN LOGIN</button>
      </form>
      <div id="adminMessage" class="message" role="status"></div>
    </div>
  </section>

  <section id="landlordPage" class="page">
    <div class="panel">
      <h2>Landlord Login</h2>
      <form id="landlordForm">
        <label for="landlordEmail">Email Address</label><input id="landlordEmail" type="email" autocomplete="username" required>
        <label for="landlordPassword">Password</label><input id="landlordPassword" type="password" autocomplete="current-password" required>
        <button class="full" type="submit">LANDLORD LOGIN</button>
      </form>
      <div id="landlordMessage" class="message" role="status"></div>
    </div>
  </section>

  <section id="tenantPage" class="page">
    <div class="panel">
      <h2>Tenant Login</h2>
      <form id="tenantForm">
        <label for="tenantEmail">Email Address</label><input id="tenantEmail" type="email" autocomplete="username" required>
        <label for="tenantPassword">Password</label><input id="tenantPassword" type="password" autocomplete="current-password" required>
        <button class="full" type="submit">TENANT LOGIN</button>
      </form>
      <div id="tenantMessage" class="message" role="status"></div>
      <p class="small">New tenant? <span class="link" id="openRegister">Create an account</span></p>
    </div>
  </section>

  <section id="registerPage" class="page">
    <div class="panel">
      <h2>Create Tenant Account</h2>
      <p class="muted">Register with your name and email address. Your landlord or administrator can link your account to a property later.</p>
      <form id="registerForm">
        <label for="registerName">Full Name</label><input id="registerName" type="text" autocomplete="name" maxlength="80" required>
        <label for="registerEmail">Email Address</label><input id="registerEmail" type="email" autocomplete="email" required>
        <label for="registerPassword">Password</label><input id="registerPassword" type="password" autocomplete="new-password" minlength="6" required>
        <button class="full" type="submit">CREATE TENANT ACCOUNT</button>
      </form>
      <div id="registerMessage" class="message" role="status"></div>
      <p class="small"><span class="link" id="backToTenant">Back to tenant login</span></p>
    </div>
  </section>

  <section id="tenantDashboardPage" class="page">
    <div class="dash-shell">
      <div class="dash-head"><div><div class="eyebrow">BUILDING MANAGER</div><h2>Tenant Dashboard</h2><p class="dash-subtitle" id="tenantWelcome">Welcome to your property account.</p></div><div class="symbol">🏢</div></div>
      <h3 class="section-title">My Financial Overview</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="dash-icon">🏠</div><h3>RENT BALANCE</h3><p class="amount" id="tenantRentBalance">KSh 0.00</p></div>
        <div class="stat-card"><div class="dash-icon">💧</div><h3>WATER BALANCE</h3><p class="amount" id="tenantWaterBill">KSh 0.00</p></div>
        <div class="stat-card"><div class="dash-icon">⚡</div><h3>ELECTRICITY BALANCE</h3><p class="amount" id="tenantElectricityBill">KSh 0.00</p></div>
      </div>
      <h3 class="section-title">My Account</h3>
      <div class="profile-box"><p><strong>Email:</strong> <span id="tenantProfileEmail"></span></p><p><strong>Account type:</strong> Tenant</p><p><strong>Property assignment:</strong> <span id="tenantPropertyStatus">Not assigned yet</span></p></div>
      <h3 class="section-title">My Bills & Payment History</h3>
      <div class="content-box"><div id="tenantPaymentHistory" class="empty">Your bills will appear here when your landlord adds them.</div></div>
      <p class="mini-note">This dashboard displays bill records entered by your landlord. It does not process M-Pesa or card payments.</p>
      <button id="tenantLogout" class="logout danger" type="button">LOG OUT</button>
    </div>
  </section>

  <section id="landlordDashboardPage" class="page">
    <div class="dash-shell">
      <div class="dash-head"><div><div class="eyebrow">BUILDING MANAGER</div><h2>Landlord Dashboard</h2><p class="dash-subtitle" id="landlordWelcome">Manage your tenants and billing.</p></div><div class="symbol">🏢</div></div>
      <h3 class="section-title">Portfolio Overview</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="dash-icon">♙</div><h3>MY TENANTS</h3><p class="amount" id="landlordTenantCount">0</p></div>
        <div class="stat-card"><div class="dash-icon">🧾</div><h3>BILLS CREATED</h3><p class="amount" id="landlordBillCount">0</p></div>
        <div class="stat-card"><div class="dash-icon">⌂</div><h3>OUTSTANDING BILLS</h3><p class="amount" id="landlordOutstanding">KSh 0.00</p></div>
      </div>
      <h3 class="section-title">My Tenant List</h3>
      <div class="content-box" id="landlordTenants"><div class="empty">Loading your linked tenants...</div></div>
      <h3 class="section-title">Create a Bill</h3>
      <div class="content-box">
        <form id="landlordBillForm">
          <label for="billTenantSelect">Tenant</label><select id="billTenantSelect" required><option value="">Select a linked tenant</option></select>
          <div class="form-grid">
            <div><label for="billType">Bill Type</label><select id="billType" required><option value="rent">Rent</option><option value="water">Water</option><option value="electricity">Electricity</option></select></div>
            <div><label for="billAmount">Amount (KSh)</label><input id="billAmount" type="number" min="1" step="0.01" required></div>
          </div>
          <label for="billDueDate">Due Date</label><input id="billDueDate" type="date" required>
          <label for="billDescription">Description (optional)</label><input id="billDescription" type="text" maxlength="140" placeholder="e.g. December rent">
          <button class="full" type="submit">SAVE BILL</button>
        </form>
        <div id="landlordBillMessage" class="message" role="status"></div>
        <p class="mini-note">Only tenants assigned to your landlord account appear in this list. An administrator must link tenant accounts before you can bill them.</p>
      </div>
      <h3 class="section-title">Recent Bills</h3>
      <div class="content-box" id="landlordBills"><div class="empty">Your bills will appear here.</div></div>
      <button id="landlordLogout" class="logout danger" type="button">LOG OUT</button>
    </div>
  </section>

  <section id="adminDashboardPage" class="page">
    <div class="dash-shell">
      <div class="dash-head"><div><div class="eyebrow">BUILDING MANAGER</div><h2>Administrator Dashboard</h2><p class="dash-subtitle" id="adminWelcome">System overview and account management.</p></div><div class="symbol">🛡️</div></div>
      <h3 class="section-title">System Overview</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="dash-icon">👥</div><h3>ALL ACCOUNTS</h3><p class="amount" id="adminUserCount">0</p></div>
        <div class="stat-card"><div class="dash-icon">🏢</div><h3>LANDLORDS</h3><p class="amount" id="adminLandlordCount">0</p></div>
        <div class="stat-card"><div class="dash-icon">♙</div><h3>TENANTS</h3><p class="amount" id="adminTenantCount">0</p></div>
      </div>
      <h3 class="section-title">Create a Landlord Profile</h3>
      <div class="content-box">
        <p class="muted">First create the landlord's email/password account in Firebase Authentication. Then enter that account's exact User UID here to create its Building Manager profile.</p>
        <form id="adminLandlordProfileForm">
          <label for="newLandlordUid">Firebase Authentication User UID</label><input id="newLandlordUid" type="text" required>
          <label for="newLandlordName">Landlord Name</label><input id="newLandlordName" type="text" maxlength="80" required>
          <label for="newLandlordEmail">Landlord Email</label><input id="newLandlordEmail" type="email" required>
          <button class="full" type="submit">CREATE LANDLORD PROFILE</button>
        </form>
        <div id="adminLandlordMessage" class="message" role="status"></div>
      </div>
      <h3 class="section-title">Assign a Tenant to a Landlord</h3>
      <div class="content-box">
        <form id="assignTenantForm">
          <label for="assignTenantUid">Tenant User UID</label><input id="assignTenantUid" type="text" required>
          <label for="assignLandlordUid">Landlord User UID</label><input id="assignLandlordUid" type="text" required>
          <button class="full" type="submit">ASSIGN TENANT</button>
        </form>
        <div id="assignTenantMessage" class="message" role="status"></div>
        <p class="mini-note">The tenant and landlord UIDs are shown in the account list below. Assigning a tenant allows that landlord to create bills for that tenant.</p>
      </div>
      <h3 class="section-title">Registered Accounts</h3>
      <div class="content-box" id="adminUsers"><div class="empty">Account list will appear here.</div></div>
      <h3 class="section-title">System Bills</h3>
      <div class="content-box" id="adminBillSummary"><div class="empty">Bill summary will appear here.</div></div>
      <button id="adminLogout" class="logout danger" type="button">LOG OUT</button>
    </div>
  </section>
</main>

<footer>© 2026 Building Manager | Premium Property Management</footer>

<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
  import {
    getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut
  } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
  import {
    getFirestore, doc, setDoc, getDoc, getDocs, collection, query, where,
    addDoc, updateDoc, serverTimestamp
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
  let currentProfile = null;
  let linkedTenants = [];

  const pages = [
    "homePage", "adminPage", "landlordPage", "tenantPage", "registerPage",
    "tenantDashboardPage", "landlordDashboardPage", "adminDashboardPage"
  ];

  function showPage(id) {
    pages.forEach(pageId => {
      const page = document.getElementById(pageId);
      if (page) page.classList.toggle("active", pageId === id);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showMessage(id, text, type = "error") {
    const box = document.getElementById(id);
    if (!box) return;
    box.className = "message " + type;
    box.textContent = text;
  }

  function clearMessage(id) {
    const box = document.getElementById(id);
    if (box) { box.className = "message"; box.textContent = ""; }
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  function formatKES(value) {
    return new Intl.NumberFormat("en-KE", {
      style: "currency", currency: "KES", minimumFractionDigits: 2
    }).format(Number(value) || 0);
  }

  function friendlyError(error) {
    const code = error && error.code ? error.code : "";
    const known = {
      "auth/email-already-in-use": "This email is already registered. Please log in.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/weak-password": "Password must contain at least 6 characters.",
      "auth/invalid-credential": "Email or password is inc
