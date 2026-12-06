---
name: voice-review
description: Review user-facing interface text against VOICE.md and the product principles in PRODUCT.md. Use when asked to review the voice or wording of a screen or component, and before opening any PR that changes UI text. Reports issues with suggested rewrites; never edits files.
---
# Voice review

Review the interface text people will read: labels, buttons, headings, messages, empty states, errors, AI content, and screen-reader text.

## What to review
- By default: user-facing text in files changed on this branch compared with main.
- If I name a screen or component, review that instead.
- Skip code comments, test names, and developer-only text.

## What to check against
- VOICE.md: plain, calm, lead with what matters, honest about uncertainty, the human decides.
- PRODUCT.md principles, especially "Accurate, never overstated" and "Calibrated trust in AI".
- AI content: every AI-proposed action or AI view is labeled "Suggested" and shows its confidence. An AI estimate is never presented as fact.

## How to report
Do not edit any files. For each issue, give:
1. Where it is (file:line or screen area)
2. The text as written
3. The rule it breaks, and why it matters to Maya
4. A suggested rewrite

Group the findings:
- **Must fix:** anything that affects trust. That includes unlabeled AI, overstated certainty, a decision whose consequence is hidden, and wording that blames the user.
- **Consider:** wording, tone and consistency.
- **Design questions:** issues that need a product or design decision, not a wording change. List them separately and don't propose copy for them.

If nothing needs changing, say so in one line. Don't invent issues to fill the report.

## Before a PR
Run this review and add the findings to the PR description under "Voice review".