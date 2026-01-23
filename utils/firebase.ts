// utils/firebase.ts

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth"; // ✅ 1. أضفنا هذا السطر المهم

// إعدادات مشروعك (كما هي)
const firebaseConfig = {
  apiKey: "AIzaSyCUCzgQRj3Ynq7CR0yLYRROg588flKdXy8",
  authDomain: "almukhtar-pharma.firebaseapp.com",
  projectId: "almukhtar-pharma",
  storageBucket: "almukhtar-pharma.firebasestorage.app",
  messagingSenderId: "921653255610",
  appId: "1:921653255610:web:461972d392cc0747e05183"
};

// تهيئة التطبيق
const app = initializeApp(firebaseConfig);

// تصدير الأدوات لنستخدمها في باقي الملفات
export const db = getFirestore(app);      // قاعدة البيانات
export const storage = getStorage(app);   // مخزن الصور
export const auth = getAuth(app);         // ✅ 2. أضفنا هذا السطر لتصدير أداة الدخول