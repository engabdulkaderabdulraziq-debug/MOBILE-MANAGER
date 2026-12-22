// ضع هنا إعدادات مشروع Firebase (Project settings > Your apps > Web app > firebaseConfig).
// القيم دي مش سرّية، الحماية الحقيقية في ملف firestore.rules.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBHd6jYP4PdVa--Aeb0_ZbH4xcP2PvXhLg",
  authDomain: "mobie-shop.firebaseapp.com",
  projectId: "mobie-shop",
  storageBucket: "mobie-shop.firebasestorage.app",
  messagingSenderId: "540449825905",
  appId: "1:540449825905:web:7389a1d22eb9002de827d0"
};
window.APP_CONFIG = {
  adminEmail: "engabdulkaderabdulraziq@gmail.com", // إيميل صاحب الموقع (اللي بيوافق على الطلبات)
  apple: false,     // خليها true بعد تفعيل Apple في Firebase (محتاج حساب Apple Developer مدفوع)
  phone: true       // دخول برقم التليفون (SMS)
};
