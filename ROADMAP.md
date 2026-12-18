# Message Hub UI roadmap

Targets are Mac and iPhone only. Shared React and TypeScript frontend with distinct navigation patterns. No iPad deliverable.

## 1 · Interactive prototype
- Mac has a sidebar, conversation list and reader. iPhone opens one view at a time.
- Simulated Gmail, PEC, Telegram and WhatsApp messages support search, unread filtering, stars, archive, inline previews and local drafts.
- Agent pause and approval decisions apply to the demo session only. Verify both layouts and reset on reload.

## 2 · Design and device validation
- Implemented in simulation: dashboard, searchable contacts, expandable cross-channel threads, security activity and persistent dark mode.
- Contact grouping uses unique fictional names. Use stable contact and thread IDs before importing any real data.
- Test keyboard navigation, focus, VoiceOver, large text, dark mode and safe areas on Mac Safari and physical iPhone. Confirm desktop packaging and iPhone distribution with the owner.

## 3 · Read-only API (in progress)
- Implemented a separate Hub inbox with same-origin GET requests, channel filtering, page navigation, on-demand message bodies, channel errors and retry. Verified with the backend demo.
- Pending isolated deployment, real certificate provisioning and revocation tests, iPhone pairing, and replacing other simulated screens. See README for the pilot.
- Agree a versioned owner API with the backend. Replace fixtures behind a typed client. Add pagination, sync health, offline and error states.
- Require authenticated server identity and revocable device sessions. Mac uses a protected local endpoint. iPhone needs private pairing and encrypted connectivity to the Mac. Do not expose the hub publicly.
- Keep provider credentials and policy enforcement in the backend. Verify blocked channels and redaction with synthetic fixtures before using real accounts.

## 4 · Owner controls
- Implement permission review, emergency suspension and audit entries. Show the exact recipient, content and attachments for each proposal.
- Require independent confirmation bound to the action. Verify expiration, replay prevention and rejection of modified proposals. No sending until the backend enforces those controls.

## 5 · Release
- Validate Mac startup and iPhone background notifications with sensitive previews off. Test lost-device revocation and server downtime. Release separately for Mac and iPhone.
