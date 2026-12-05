# Production architecture

## Boundaries
- thechallengerclub.com: existing Carrd archive/club introduction; leave intact.
- conversations.thechallengerclub.com: dedicated member application, separate build and deployment.
- Staff moderation: authenticated role-protected routes within the app; no publicly accessible legacy command panel.
- Existing root HTML and internal folder: legacy prototype, not production member infrastructure.

## Proposed backend
Use managed authentication and a relational database with server-enforced permissions. Store private account identity separately from public pseudonyms. Tables: member_profiles, questions, rounds, contributions, selected_perspectives, moderation_events, local_groups, group_memberships. Enforce unique contribution per member, round and kind; exactly two distinct approved selections before opening reflection. All transitions authorized and transactional. Private submissions visible only to their author and authorized editors until publication. Public readers see explicitly published contributions only. Never expose emails, ZIP codes or private moderation notes. ZIP discovery is opt-in and returns approximate group locations, not member addresses.

## Release sequence
1. Content preview: existing brand assets, question library, individual read-only question pages.
2. Accounts: real authentication, verified email, pseudonyms, rate limits, reporting and deletion paths.
3. Initial submissions and editor review: server-enforced lifecycle, moderation audit, abuse controls.
4. Publish two perspectives; one final contribution per member, moderated archive.
5. Local groups and Challenger Nights; opt-in location discovery.

No voting or popularity rankings at launch. Do not reuse browser-stored credentials or submission data. Do not deploy the internal legacy directory. Existing public repository history contains a default admin credential: treat it as exposed, rotate anywhere reused, and do not use it for real access. Existing login and submission pages use localStorage and must be disabled or replaced before collecting real information. Production deployment mapping and Carrd font assets are not verified. Keep main unchanged pending review.

## Acceptance gates
Verify desktop/mobile against the actual existing site, keyboard navigation, server-side authorization, cross-account access denial, private data redaction, duplicate submission prevention, moderation transitions and backup/restore. No production deployment until authentication and privacy checks pass.
