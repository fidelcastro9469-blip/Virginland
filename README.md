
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
</body>
</html>
