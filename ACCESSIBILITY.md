# Accessibility: WCAG 2.2 AA minimum

Applies to every product built on this design system.

## Color and contrast
- Text: 4.5:1 minimum; large text (18px+, or 14px+ bold): 3:1.
- UI components and graphics (borders, icons, chart lines): 3:1 against their background.
- Never use color alone to convey meaning. Severity = icon + label + color.
- Selected, error and disabled states are shown with more than color
  (border, icon, text or weight).
- Verify contrast with a checker; don't assume a token passes.

## Keyboard
- Every action works with a keyboard alone.
- Tab order follows the visual reading order.
- In lists: arrow keys move between rows; Enter opens the selected row.
- No keyboard traps; Esc closes panels and menus.
- Provide a "Skip to main content" link.

## Focus
- Focus is always visible: 2px teal-700 ring with 2px offset.
- Focus is never hidden behind sticky headers or panels.
- After an action (e.g., Accept), focus moves somewhere predictable,
  such as the next row in the list.

## Targets
- Click and tap targets are at least 24×24px; primary decision buttons at least 32px tall.

## Screen readers
- Use semantic HTML first (button, table, list, headings in order); ARIA only when needed.
- Every icon-only button has an accessible name.
- Severity is announced in words ("Critical severity").
- AI content is announced as "AI suggestion," with confidence, before its content.
- Status changes (accepted, rejected, escalated) are announced via a polite live region.
- Errors are announced and linked to the field they belong to.

## Data visualization
- Every chart has a text summary of what it shows (e.g., "Oil temperature rose
  4°C over 14 days, crossing the threshold on Dec 3").
- A data table alternative is available.
- Series are distinguishable without color (line style, markers, direct labels).

## Motion and time
- Respect prefers-reduced-motion.
- No content flashes more than 3 times per second.
- No time limits on decisions; auto-refresh never moves content under the user.

## Text and zoom
- Layout works at 200% zoom and 400% reflow without loss of content.
- Text can be resized; no text in images.

## AI-specific
- AI-generated content is always identified visually AND to assistive technology.
- Confidence and reasoning are available in text, not only as a visual meter.
- Users can always reach and change an AI-influenced decision by keyboard.

## Testing (before any PR)
- Keyboard-only pass of the full flow.
- Automated check (axe DevTools or Lighthouse): no critical issues.
- Screen reader spot-check (VoiceOver on Mac) of the main flow.