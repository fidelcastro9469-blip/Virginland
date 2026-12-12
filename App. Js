import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// LOGIN SYSTEM

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  message.textContent = "Checking your account...";

  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const userRef = doc(db, "users", result.user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      throw new Error("Your account profile was not found.");
    }

    const profile = userSnap.data();

    const role = String(profile.role || "").toLowerCase();

    const allowedRoles = {
      admin: ["admin", "administrator"],
      landlord: ["landlord"],
      tenant: ["tenant"]
    };

    if (!allowedRoles[selectedRole]?.includes(role)) {
      await signOut(auth);
      throw new Error("You are not authorized for this login panel.");
    }

    if (profile.status === "pending" || profile.status === "disabled") {
      await signOut(auth);
      throw new Error("Your account is awaiting approval or is disabled.");
    }

  
if (!allowedRoles[window.selectedRole]?.includes(role)) {
  await signOut(auth);
  throw new Error("You are not authorized for this login panel.");
}

if (profile.status === "pending" || profile.status === "disabled") {
  await signOut(auth);
  throw new Error("Your account is awaiting approval or is disabled.");
}

if (window.selectedRole === "admin") {
  window.location.href = "admin.html";
} else if (window.selectedRole === "landlord") {
  window.location.href = "landlord.html";
} else {
  window.location.href = "tenant.html";
}


  } catch (error) {
    message.textContent = error.message;
  }
});

// TENANT REGISTRATION

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("tenantName").value.trim();
  const email = document.getElementById("tenantEmail").value.trim();
  const password = document.getElementById("tenantPassword").value;

  const message = document.getElementById("registerMessage");

  message.textContent = "Creating your account...";

  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await setDoc(doc(db, "users", result.user.uid), {
      uid: result.user.uid,
      name: name,
      email: email,
      role: "tenant",
      status: "pending",
      createdAt: serverTimestamp()
    });

    await signOut(auth);

    message.textContent =
      "Registration successful! Your account is awaiting approval.";

    registerForm.reset();

  } catch (error) {
    message.textContent = error.message;
  }
});
