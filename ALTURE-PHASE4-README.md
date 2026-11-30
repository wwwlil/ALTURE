# ALTURE Phase 4
Overlay for Phase 3. Stop dev server, commit existing changes, unzip into project root, run npm run build then npm run dev. No new dependencies. Existing assets, homepage component, root layout and wellness pages are untouched. Five files are replaced; inspect git diff after installation.

Test /, /wellness, /consultation and /portal at widths 320, 390, 440 and desktop. Check menu, keyboard focus, reduced motion, consultation back/continue/restart and dashboard sections. Check console warnings. The mobile crop is a CSS adjustment, not a new photograph.

Integration is intentionally disabled. Before implementing MyOrbitHealth: obtain official API docs, sandbox, auth scopes, patient identity and consent requirements, webhook verification and clinical workflow specification. Establish server-side session authorization, privacy and security review, audit logging without sensitive payloads, and applicable agreements. Do not collect patient data in the demo. Clinical decisions must originate from authorized clinicians; no client-side approval or purchase logic. No invented endpoints or credentials. No production clinical readiness claimed.

Build and browser testing must be performed in the actual project.
