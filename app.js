
import { auth, db } from "./firebase.js";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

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

const SUPABASE_URL = "https://qmtzdavlcxwktzygusxf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_pQEU6ejPhXQnBCgm9vhUhQ_rjgUZIs_";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// CONNECT TENANT TO SUPABASE
async function syncTenantToSupabase(user, name) {
  const token = await user.getIdToken();

  const response = await fetch(
    `${SUPABASE_URL}/functions/v1/sync-tenant`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ name })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Tenant synchronization failed.");
  }

  return result;
}


// LOGIN SYSTEM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");
    const selectedRole = window.selectedRole;

    if (!selectedRole) {
      message.textContent = "Please select your login panel first.";
      return;
    }

    message.textContent = "Checking your account...";

    try {

      // ADMIN LOGIN
      if (selectedRole === "admin") {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;

        const userId = data.user?.id;

        const { data: profile, error: profileError } =
          await supabase
            .from("users")
            .select("role")
            .eq("id", userId)
            .maybeSingle();

        if (profileError) throw profileError;

        if (!profile) {
          throw new Error("Administrator profile not found.");
        }

        const role = String(profile.role || "").toLowerCase();

        if (!["admin", "administrator"].includes(role)) {
          throw new Error("You are not authorized as administrator.");
        }

        message.textContent = "Opening administrator dashboard...";
        window.location.replace("admin.html");
        return;
      }

      // TENANT AND LANDLORD LOGIN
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
        landlord: ["landlord"],
        tenant: ["tenant"]
      };

      if (!allowedRoles[selectedRole]?.includes(role)) {
        throw new Error("You are not authorized for this login panel.");
      }

      if (profile.status === "disabled") {
        throw new Error("Your account is disabled.");
      }

      // SYNC TENANT WHEN THEY LOG IN
      if (selectedRole === "tenant") {
        try {
          await syncTenantToSupabase(
            result.user,
            profile.name || email
          );
        } catch (syncError) {
          console.error("Tenant sync error:", syncError);
          message.textContent =
            "Login successful, but tenant synchronization failed: " +
            syncError.message;
        }

        window.location.replace("tenant.html");
        return;
      }

      window.location.replace("landlord.html");

    } catch (error) {
      if (selectedRole === "admin") {
        await supabase.auth.signOut();
      } else if (auth.currentUser) {
        await signOut(auth);
      }

      message.textContent = error.message;
    }
  });
}


// TENANT REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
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

      // SAVE TENANT IN FIREBASE
      await setDoc(doc(db, "users", result.user.uid), {
        name,
        email,
        role: "tenant",
        createdAt: serverTimestamp()
      });

      // SAVE MATCHING TENANT IN SUPABASE
      try {
        await syncTenantToSupabase(result.user, name);

        message.textContent =
          "Registration successful! Your account is ready.";

      } catch (syncError) {
        console.error("Tenant sync error:", syncError);

        message.textContent =
          "Account created, but Supabase synchronization failed. " +
          "Please log in to retry. " + syncError.message;
      }

      await signOut(auth);
      registerForm.reset();

    } catch (error) {
      message.textContent = error.message;
    }
  });
}

