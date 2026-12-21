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

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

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
      if (selectedRole === "admin") {
        // 1. Sign in to Supabase Auth so admin.html sees an active session
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        const userId = data.user?.id;
        if (!userId) {
          throw new Error("Supabase session did not return a user.");
        }

        // 2. Verify administrator role in Supabase public.users
        const { data: profile, error: profileError } = await supabase
          .from("users")
          .select("role, status")
          .eq("id", userId)
          .maybeSingle();

        if (profileError) throw profileError;
        if (!profile) {
          throw new Error("Your administrator profile was not found.");
        }

        const role = String(profile.role || "").toLowerCase();
        if (!["admin", "administrator"].includes(role)) {
          throw new Error("You are not authorized for this login panel.");
        }
        if (profile.status === "disabled") {
          throw new Error("Your account is disabled.");
        }

        // 3. Confirm session is persisted in storage before redirecting
        const { data: sessionCheck } = await supabase.auth.getSession();
        if (!sessionCheck?.session) {
          throw new Error("Failed to persist Supabase session.");
        }

        window.location.replace("admin.html");
        return;
      }

      // Landlord & Tenant login flow via Firebase Auth + Firestore
      const result = await signInWithEmailAndPassword(auth, email, password);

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

      if (selectedRole === "landlord") {
        window.location.href = "landlord.html";
      } else {
        window.location.href = "tenant.html";
      }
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

// TENANT REGISTRATION (Firebase)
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
      const result = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", result.user.uid), {
        name,
        email,
        role: "tenant",
        createdAt: serverTimestamp()
      });

      await signOut(auth);

      message.textContent = "Registration successful! You can now log in.";
      registerForm.reset();
    } catch (error) {
      message.textContent = error.message;
    }
  });
}
