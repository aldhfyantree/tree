// site-config.js — everything that is specific to this family lives here.
export const firebaseConfig = {
  apiKey: "AIzaSyCztDDBhpN8OXs2AxZzvwMjqsV9TW2z8JU",
  authDomain: "aldhfyan-family.firebaseapp.com",
  projectId: "aldhfyan-family",
  storageBucket: "aldhfyan-family.firebasestorage.app",
  messagingSenderId: "408477579433",
  appId: "1:408477579433:web:e90d887bf834220eae91b8",
};
export const SITE_TITLE = "شجرة الضفيان";
export const ROOT_NAME = "راشد «ضفي»";
export const ROOT_LABEL = "ضفي";
export const FILE_PREFIX = "aldhfyan-tree";
export const GUIDE_KEY = "dhafyan-guide-seen-v1";
// The owner's phone must ALSO be set in firestore.rules (isOwner).
// reCAPTCHA Enterprise site key registered for App Check (Firebase console > App Check).
// Leave empty to run without App Check.
export const APP_CHECK_SITE_KEY = "";
export const ADMIN_PHONES = ["+966552806075"];
