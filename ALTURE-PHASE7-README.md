# Phase 7 — preview polish
Based on supplied Phase 6 package and earlier project backup. No new dependencies or backend changes.
Before merging, compare src/app/layout.tsx with your local version; preserve any local changes. Copy the new CSS and icon, and add the CSS import and icon metadata manually if needed. Existing favicon.ico may still be emitted by Next.js file-based metadata; inspect browser head and remove or replace that old default icon only if necessary.
Run npm run build and npm run dev. Check /, /wellness, /portal, /account, /consultation, /integration-preview at 320, 440, 768, 1024 and desktop widths. Test keyboard navigation and reduced motion. Confirm demo API remains fictional and robots remains blocked.
Private preview requires actual hosting access protection; robots/noindex are not access controls. Do not deploy real patient data, credentials or clinical services. No supplier connection added.
Build and browser tests must be run locally; this package has not been built against your live checkout.
