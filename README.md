
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Building Manager</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f4f6fa;
      color: #172033;
    }

    header {
      background: #101d35;
      color: white;
      padding: 25px 20px;
      text-align: center;
    }

    header h1 {
      margin: 0;
      font-size: 28px;
    }

    nav {
      background: #182b4b;
      padding: 15px;
      text-align: center;
    }

    nav a {
      color: white;
      text-decoration: none;
      margin: 0 10px;
      font-size: 14px;
    }

    .hero {
      text-align: center;
      padding: 65px 20px;
    }

    .hero h2 {
      font-size: 30px;
      color: #101d35;
    }

    .hero p {
      color: #667085;
      line-height: 1.7;
    }

    .login-buttons {
      margin-top: 25px;
    }

    button {
      background: #d6a53b;
      color: #101d35;
      border: none;
      padding: 14px 25px;
      margin: 8px;
      border-radius: 6px;
      font-size: 15px;
      font-weight: bold;
      cursor: pointer;
    }

    .features {
      padding: 25px 20px;
      text-align: center;
    }

    .feature-box {
      background: white;
      padding: 22px;
      margin: 15px auto;
      max-width: 400px;
      border-radius: 10px;
      box-shadow: 0 3px 12px #00000010;
    }

    footer {
      background: #101d35;
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: 35px;
    }
  </style>
</head>

<body>

  <header>
    <h1>BUILDING MANAGER</h1>
    <p>Smart Property Management System</p>
  </header>

  <nav>
    <a href="#home">Home</a>
    <a href="#features">Features</a>
    <a href="#login">Login</a>
  </nav>

  <section class="hero" id="home">
    <h2>Manage Your Properties Easily</h2>

    <p>
      Manage buildings, tenants, rent payments,
      water bills and electricity bills
      all in one place.
    </p>

    <div class="login-buttons" id="login">
      <button onclick="alert('Landlord login coming soon!')">
        LANDLORD LOGIN
      </button>

      <button onclick="alert('Tenant login coming soon!')">
        TENANT LOGIN
      </button>
    </div>
  </section>

  <section class="features" id="features">
    <h2>Our Features</h2>

    <div class="feature-box">
      <h3>🏢 Building Management</h3>
      <p>Manage multiple buildings and apartments.</p>
    </div>

    <div class="feature-box">
      <h3>💰 Rent Management</h3>
      <p>Track rent payments and outstanding balances.</p>
    </div>

    <div class="feature-box">
      <h3>💧 Water Bills</h3>
      <p>Calculate and manage monthly water bills.</p>
    </div>

    <div class="feature-box">
      <h3>⚡ Electricity Bills</h3>
      <p>Track electricity usage and payments.</p>
    </div>
  </section>

  <footer>
    <p>© 2026 Building Manager. All Rights Reserved.</p>
  </footer>
<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAzxrZU9Sv3lg2IIqduAS0ibkBtPBthZoA",
    authDomain: "virginland-d94d7.firebaseapp.com",
    projectId: "virginland-d94d7",
    storageBucket: "virginland-d94d7.firebasestorage.app",
    messagingSenderId: "968181900591",
    appId: "1:968181900591:web:323c64ca5267bbf244adda",
    measurementId: "G-ZCF88WNR3Z"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Building Manager</title>

<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f3f5f9;color:#172033}
header{background:#101d35;color:white;padding:25px;text-align:center}
header h1{margin:0;color:#e6b64d}
nav{background:#182b4b;padding:15px;text-align:center}
nav a{color:white;text-decoration:none;margin:12px}
main{max-width:440px;margin:45px auto;padding:25px}
.card{background:white;padding:25px;border-radius:12px;box-shadow:0 4px 18px #0001}
h2{text-align:center}
input,select{width:100%;padding:13px;margin:10px 0;border:1px solid #ddd;border-radius:6px}
button{width:100%;padding:14px;margin-top:12px;border:0;border-radius:6px;background:#d6a53b;font-weight:bold;font-size:15px}
button.secondary{background:#182b4b;color:white}
.hidden{display:none}
.message{text-align:center;font-size:14px;margin-top:12px}
footer{text-align:center;padding:25px;color:#667085}
</style>
</head>

<body>

<header>
<h1>BUILDING MANAGER</h1>
<p>Smart Property Management System</p>
</header>

<nav>
<a href="#" onclick="showPage('home')">Home</a>
<a href="#" onclick="showPage('login')">Login</a>
<a href="#" onclick="showPage('register')">Register</a>
</nav>

<main>

<section id="home" class="card">
<h2>Manage Your Properties</h2>
<p>Manage buildings, tenants, rent, water bills and electricity bills in one place.</p>
<button onclick="showPage('login')">LOGIN</button>
<button class="secondary" onclick="showPage('register')">CREATE ACCOUNT</button>
</section>

<section id="login" class="card hidden">
<h2>Account Login</h2>

<select id="loginRole">
<option value="tenant">Tenant</option>
<option value="landlord">Landlord</option>
</select>

<input id="loginEmail" type="email" placeholder="Email address">
<input id="loginPassword" type="password" placeholder="Password">

<button onclick="loginUser()">LOGIN</button>
<p class="message" id="loginMessage"></p>
</section>

<section id="register" class="card hidden">
<h2>Create Account</h2>

<select id="registerRole">
<option value="tenant">Tenant</option>
<option value="landlord">Landlord</option>
</select>

<input id="registerName" placeholder="Full name">
<input id="registerEmail" type="email" placeholder="Email address">
<input id="registerPassword" type="password" placeholder="Create password">

<button onclick="registerUser()">REGISTER</button>
<p class="message" id="registerMessage"></p>
</section>

<section id="dashboard" class="card hidden">
<h2 id="welcome"></h2>
<p id="accountRole"></p>
<div id="dashboardContent"></div>
<button class="secondary" onclick="logoutUser()">LOG OUT</button>
</section>

</main>

<footer>
Building Manager © 2026
</footer>

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import {
 getAuth, createUserWithEmailAndPassword,
 signInWithEmailAndPassword, signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import {
 getFirestore, doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

/* PASTE YOUR EXISTING FIREBASE CONFIGURATION HERE */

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

window.showPage = function(page){
 ["home","login","register","dashboard"].forEach(id=>{
  document.getElementById(id).classList.add("hidden");
 });
 document.getElementById(page).classList.remove("hidden");
};


window.registerUser = async function() {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value;
  const role = document.getElementById("registerRole").value;

  try {
    if (role !== "tenant") {
      alert("Landlord accounts must be created by an authorized administrator.");
      return;
    }

    const userCredential = await createUserWithEmailAndPassword(
      auth, email, password
    );

    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: user.email,
      role: "tenant",
      createdAt: serverTimestamp()
    });

    alert("Tenant account created successfully!");
    showPage("login");

  } catch (error) {
    console.error("Registration error:", error);
    alert("Registration failed: " + error.message);
  }
};
  
 const name = document.getElementById("registerName").value.trim();
 const email = document.getElementById("registerEmail").value.trim();
 const password = document.getElementById("registerPassword").value;
 const role = document.getElementById("registerRole").value;
 const message = document.getElementById("registerMessage");

 message.textContent = "Creating account...";

 try{
  const result = await createUserWithEmailAndPassword(auth,email,password);
  await setDoc(doc(db,"users",result.user.uid),{
   name:name,
   email:email,
   role:role,
   createdAt:serverTimestamp()
  });
  message.textContent = "Account created successfully. Please log in.";
  await signOut(auth);
  showPage("login");
 }catch(error){
  message.textContent = error.message;
 }
};

window.loginUser = async function(){
 const email = document.getElementById("loginEmail").value.trim();
 const password = document.getElementById("loginPassword").value;
 const selectedRole = document.getElementById("loginRole").value;
 const message = document.getElementById("loginMessage");

 message.textContent = "Checking account...";

 try{
  const result = await signInWithEmailAndPassword(auth,email,password);
  const profile = await getDoc(doc(db,"users",result.user.uid));

  if(!profile.exists()){
   throw new Error("Account profile not found.");
  }

  const data = profile.data();

  if(data.role !== selectedRole){
   await signOut(auth);
   throw new Error("This account does not have that login role.");
  }

  document.getElementById("welcome").textContent="Welcome, "+data.name;
  document.getElementById("accountRole").textContent="Account: "+data.role;

  document.getElementById("dashboardContent").textContent =
   data.role === "landlord"
   ? "Landlord dashboard. Property and tenant management will appear here."
   : "Tenant dashboard. Your rent and utility bills will appear here.";

  showPage("dashboard");

 }catch(error){
  message.textContent=error.message;
 }
};

window.logoutUser = async function(){
 await signOut(auth);
 showPage("home");
};
</script>

</body>
</html>

</body>
</html>
