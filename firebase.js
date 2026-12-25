/*
 * Edura Hub — Optional Firebase Integration Reference
 * -------------------------------------------------------------------------
 * Security note:
 *   1. The previous version of this file used CommonJS require() inside
 *      public/ (which fails in browsers) and fetched Firestore collections
 *      without authentication or security rules.
 *   2. Never commit service-account private keys or admin credentials here.
 *   3. Client-side Firebase config values identify your Firebase project;
 *      actual data protection MUST be enforced in Firestore Security Rules
 *      (see /firestore.rules in the repository root) and Firebase App Check.
 *   4. Load the Firebase SDK from the latest patched v10+ modular CDN
 *      (or bundled via npm with `npm audit` clean) — never pinned v8.2.3.
 *
 * When you are ready to connect dynamic cloud data, enable Firebase Hosting
 * or inject your web config securely and enforce read-only public access on
 * curated resource documents and admin-only writes via custom claims.
 */
(function () {
  'use strict';
  window.EduraCloudConfig = Object.freeze({
    enabled: false,
    provider: 'static-verified-catalog'
  });
})();