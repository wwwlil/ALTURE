# ALTURE Phase 5 — additive backend scaffold
The fictional integration preview is for local development. The public site directs retired patient-facing routes to the care guide.

## Local setup
Set `ALTURE_INTEGRATION_MODE=demo` in your local environment and run `npm run dev`. Open `/integration-preview`. The public clinical handoff is configured separately in `ALTURE-PHASE5.env.example`.

## Internal API (not supplier API)
GET /api/alture/demo?scenario=not_started (or awaiting_clinician, review_complete, closed). Returns fictional fixed state, connected:false, clinicalDecision:null, purchasingEnabled:false. Invalid/duplicate/unknown query parameters return 400. Requests outside explicit demo mode in `next dev` return 503 for valid scenarios. Other HTTP methods are not implemented. No persistence, authentication, patient IDs, forms, payments or external calls. The production site disables this endpoint and redirects the integration preview to the care guide. No real information should be sent even in query strings (server logs may record URLs).

## Future integration gates
Obtain authorized API documentation, sandbox access, auth/session model, scopes, consent and intake schemas, state mapping, webhook signature and replay rules, error/rate limits, data retention and deletion, pharmacy and payment responsibilities. Confirm applicable privacy obligations and agreements with provider and hosting vendors. Implement a server-only adapter with validated configuration, verified identity and object-level authorization, runtime response validation, timeouts, redacted logging and audit controls. Keep secrets outside client bundles and source control. Verify clinician decisions through authoritative provider responses; never infer approval from review completion. No real data or transactions until security and clinical review and end-to-end sandbox tests pass. No supplier URLs or endpoint assumptions are implemented.

## Checks
In local development with demo mode enabled, request `/api/alture/demo?scenario=awaiting_clinician` (200), then repeat with `scenario=invalid` (400). POST should return 405. Check the no-store header and `purchasingEnabled:false` for all states. In a production build, confirm that the same valid scenario returns 503 and `/integration-preview` redirects to `/how-it-works`.
