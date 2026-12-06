# Project: Asset Health Triage

A prototype where AI flags equipment risks and a reliability engineer reviews each one.
Stack: React, TypeScript, Tailwind CSS v4, Vite.

## Read first
Before any UI work, read PRODUCT.md (this product) and DESIGN.md, ACCESSIBILITY.md,
VOICE.md (the shared system).

## Rules
- Use design tokens only. No hardcoded colors, spacing or font sizes.
- Severity colors appear only where severity is communicated.
- Build reusable components before screens.
- Every interactive element works by keyboard, with a visible focus ring.
- All copy follows VOICE.md.
- Use the sample data in PRODUCT.md.

## Review checklist (run before saying you're done)
- [ ] Tokens used everywhere; no hardcoded values
- [ ] Severity colors appear only where severity is communicated
- [ ] Severity shown as icon + label + color
- [ ] Keyboard pass works end to end; focus visible throughout
- [ ] Contrast checked, not assumed
- [ ] AI content labeled and announced, with confidence and reason
- [ ] Copy follows VOICE.md
- [ ] Nothing looks finished that isn't: list gaps and shortcuts honestly

## Workflow
- Work on a branch, never directly on main.
- Commit in small steps with clear messages.
- Before opening a PR that changes UI text, run the voice-review skill and add its findings to the PR description.
- Open a pull request for review when done.