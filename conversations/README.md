# Challenger Club Conversations

Independent application boundary for conversations.thechallengerclub.com. The root Vite archive remains unchanged. This folder is a content and workflow foundation, not a deployed application.

## Structure
- questions.json: stable IDs and editorial preview question bank.
- workflow.mjs: pure lifecycle and contribution rules (not an authorization boundary).
- workflow.test.mjs: executable Node tests.
- messaging.md: approved-direction copy for integration with the existing Carrd design.
- ../docs/conversations-architecture.md: production architecture and release gates.

Run from repository root: `node --test conversations/workflow.test.mjs`.

Do not publish a substitute visual identity: obtain the actual Conversations CSS, font and logo before building the public interface. No response, vote or account collection in preview mode.
