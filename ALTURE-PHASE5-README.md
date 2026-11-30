# ALTURE Phase 5 — additive backend scaffold
Install at the existing project root. No existing files are replaced. No new dependencies. The existing portal and consultation are unchanged; the separate /integration-preview page exercises the mock route.

## Local setup
Stop dev server. Commit Phase 4 after checking git status for secrets. Extract ZIP at project root. Optionally copy ALTURE-PHASE5.env.example to .env.local if no existing file; demo is default. Run npm run build then npm run dev. Open /integration-preview.

## Internal API (not supplier API)
GET /api/alture/demo?scenario=not_started (or awaiting_clinician, review_complete, closed). Returns fictional fixed state, connected:false, clinicalDecision:null, purchasingEnabled:false. Invalid/duplicate/unknown query parameters return 400. Non-demo integration mode returns 503. Other HTTP methods are not implemented. No persistence, authentication, patient IDs, forms, payments or external calls. Public demo route is not a patient endpoint; remove or restrict before public deployment. No real information should be sent even in query strings (server logs may record URLs).

## Future integration gates
Obtain authorized API documentation, sandbox access, auth/session model, scopes, consent and intake schemas, state mapping, webhook signature and replay rules, error/rate limits, data retention and deletion, pharmacy and payment responsibilities. Confirm applicable privacy obligations and agreements with provider and hosting vendors. Implement a server-only adapter with validated configuration, verified identity and object-level authorization, runtime response validation, timeouts, redacted logging and audit controls. Keep secrets outside client bundles and source control. Verify clinician decisions through authoritative provider responses; never infer approval from review completion. No real data or transactions until security and clinical review and end-to-end sandbox tests pass. No supplier URLs or endpoint assumptions are implemented.

## Checks
Run curl -i 'http://localhost:3000/api/alture/demo?scenario=awaiting_clinician' (200); repeat with scenario=invalid (400). POST should return 405. Set ALTURE_INTEGRATION_MODE=live in local environment and restart to verify 503, then restore demo. Check no-store header and purchasingEnabled:false for all states. Verify existing pages still render and mobile preview fits. Full Next.js build must be run in your project.
