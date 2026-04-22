// =============================================
//  WINWAY — Firebase Config & Shared Utilities
// =============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ---- Firebase Configuration ----
const firebaseConfig = {
  apiKey: "AIzaSyDOiK__DrrK0SYP5rEYXWCWrn9XCcLgC2M",
  authDomain: "winway-f9aaa.firebaseapp.com",
  projectId: "winway-f9aaa",
  storageBucket: "winway-f9aaa.firebasestorage.app",
  messagingSenderId: "666035470886",
  appId: "1:666035470886:web:cc14574906b86eda409ce7",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// ---- Export everything needed ----
export {
  auth,
  db,
  googleProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  onSnapshot,
};

// ============================================================
//  SHARED HELPERS
// ============================================================

/** Show an alert inside a container element */
export function showAlert(containerId, message, type = "error") {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="alert alert-${type}">
      <span>${type === "error" ? "⚠️" : "✅"}</span>
      <span>${message}</span>
    </div>`;
}

/** Set button loading state */
export function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (loading) {
    btn.disabled = true;
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = `<span class="spinner"></span>`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
  }
}

/** Toggle password visibility */
export function togglePassword(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    btnEl.textContent = "🙈";
  } else {
    input.type = "password";
    btnEl.textContent = "👁️";
  }
}

/** Get status color */
export function statusColor(status) {
  const map = {
    faible: "#16a34a",
    moyen: "#f97316",
    plein: "#ef4444",
    hors_service: "#94a3b8",
    fermee: "#94a3b8",
  };
  return map[status] || "#94a3b8";
}

/** Get status label */
export function statusLabel(status) {
  const map = {
    faible: "Faible attente",
    moyen: "Attente moyenne",
    plein: "Longue attente",
    hors_service: "Hors service",
    fermee: "Fermé",
  };
  return map[status] || "Inconnu";
}

/** Get badge class */
export function statusBadgeClass(status) {
  const map = {
    faible: "badge-green",
    moyen: "badge-orange",
    plein: "badge-red",
    hors_service: "badge-grey",
    fermee: "badge-grey",
  };
  return map[status] || "badge-grey";
}

/** Navigate to a page */
export function goTo(page) {
  window.location.href = page;
}

/** Get URL param */
export function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
