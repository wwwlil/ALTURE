# ALTURE Phase 2
Run the installation commands supplied in chat from the existing alture project. This package adds route-group pages and scoped CSS, and updates only homepage links. Existing globals.css, layout.tsx, logo and images are required and untouched.

## Integration boundary
No MyOrbitHealth endpoints or credentials were provided. No API requests, authentication, clinical records, payments or prescribing are implemented. Demo state is in memory only. Before integration obtain authorized API documentation, sandbox credentials, identity and consent requirements, applicable privacy/security agreements, and clinician/pharmacy workflow rules. Implement server-only credentials, verified authentication, authorization, audit logging and validated webhooks; never put secrets in NEXT_PUBLIC variables. Do not enable clinical workflows until reviewed and tested.

## Verify
Run npm run dev; visit /, /wellness, /wellness/movement, /wellness/longevity, /wellness/metabolic-health, /about, /how-it-works, /consultation, /portal, /faq. Test keyboard navigation, mobile widths, demo back/continue/reset and portal preview. Run npm run build before deployment.

## Footer Instagram profile

Set `ALTURE_INSTAGRAM_URL` in the project-root `.env.local` to the verified ALTURE Instagram profile URL. Restart `npm run dev` to preview it, or set the variable before building for deployment. The footer derives the handle from the profile URL. Leave it unset to hide Instagram.
