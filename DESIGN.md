# Design system

A reusable system for AI-assisted operational products. Product-specific context
lives in each product's PRODUCT.md. Accessibility rules: ACCESSIBILITY.md.
Voice and tone: VOICE.md.

Foundations: type ramp and spacing scale from Fluent 2; severity indicator
approach informed by Carbon's status indicator pattern.

## Theme and density
- Light theme (dark theme = future work, for control-room use)
- Compact density: built for scanning dense, real data

## Tokens (use these only, never hardcoded values)
Tokens are two-tier: primitives (raw Tailwind colors, hidden from pickers) and
semantic tokens (named by role, scoped to fill, text or stroke). Design and code
use the same semantic names.

### Neutrals
- surface: white
- surface-raised: slate-50
- surface-sunken: slate-100 (neutral tag background)
- border: slate-200 (dividers and card edges only)
- border-strong: form field outlines (must meet 3:1 against its background)
- text-primary: slate-900
- text-secondary: slate-600

### Accent (brand nod to GE Vernova evergreen)
- accent: teal-700 (primary buttons, selected states, focus)
- accent-subtle: teal-50 (selected row background)

### Severity (text / badge background / fill / icon)
- critical: red-700 / red-50 / red-600 / filled octagon with "!"
- high: orange-700 / orange-50 / orange-500 / filled triangle with "!"
- medium: amber-800 / amber-100 / amber-400 / outlined triangle with "!"
- low: slate-700 / slate-100 / slate-400 / outlined circle with "i"
Medium uses a yellow badge background (amber-100) with dark text and icon, so it
reads as yellow, never as red or brown. Icons always use the text token.
Verify contrast for every pair with a checker.

### Severity palette is reserved
- Severity tokens are used ONLY to show severity.
- Never use them for buttons, links, accents, selection, branding, errors,
  charts of non-severity data, or decoration.
- No other palette may reuse or approximate these hues (no other reds, oranges, ambers).
- If something isn't communicating severity, it can't use a severity color.
- Never use yellow or amber as text color.

### AI
- ai: violet-700 text / violet-50 background / violet-500 fill / sparkle icon
- Violet is used only for AI-generated content.

### Errors (form validation)
- Errors are neutral, never red (red is reserved for severity):
  text-primary + error icon + thick border-strong outline + message text.

### Spacing
Fluent 2 spacing ramp (2–48px), bound to variables.
- 4: inside a group (label to value, title to subtitle)
- 8: between closely related items (icon to text)
- 12: between groups or sections
- 16: card padding
- 24: detail pane padding
- 32: page padding
Rule: space inside a group is always smaller than space between groups.

### Type
- Font: Inter for all text. No monospace.
- Numbers: tabular-nums wherever data appears.
- Asset IDs: Inter's slashed zero and disambiguation features, so 0/O and 1/l/I
  are distinct.
- Text styles follow Fluent 2's type ramp and line heights:
  caption, caption-strong, body, body-strong, body-bold, subtitle, title.
- Every text layer uses a text style; no one-off sizes.

### Radius
- sm: 4px (controls, badges, tags)
- md: 8px (cards, panels)

### Focus
- 2px accent ring with 2px offset on every interactive element.

## Components (when to use each)
Build with small, composable components. Use component properties (boolean,
text, instance swap) and slots for flexible content.

- Button
  - Primary, Secondary, Ghost × sizes S / M / L × states default, hover,
    focus, disabled. Optional leading icon.
  - Primary: one per view, the main action.
  - Never severity colors on buttons.

- Tag
  - Small label for an item's source or status. No border, caption (regular) text.
  - No tag means a standard procedure. Never show a "Standard" tag.
  - Neutral: surface-sunken background, text-secondary (e.g. "AI followed").
  - AI: ai background, sparkle, ai text; "Suggested", only on actions the AI proposed.

- Severity badge
  - Icon and label are always one unit: never show a severity icon alone,
    and never separate the label from its icon.
  - Uses the severity tokens and standard shapes (octagon, filled triangle,
    outlined triangle, circle).
  - Same size and shape for all levels; only icon, label and color change.
  - Two styles:
    - Default: icon + label on the severity background. Use in detail views.
    - Inline (Carbon's shape indicator pattern): 12px shape before the label,
      label in caption-strong using the severity text token, no background.
      Use in list rows and action rows.
  - In list rows, the Inline badge sits at the start of the secondary line,
    followed by the impact, vertically centered with the impact text.

- Text field
  - Vertical stack: label, input, helper text. Input or textarea.
  - States: default, focus, error (neutral error styling), disabled.

- Label + value
  - Caption label with its value, for facts like "Customers served: 8,000".
  - Vertical or horizontal layout.

- List row
  - Leading slot, content (title + secondary line), trailing slot.
  - States: default, hover, selected (accent border + accent-subtle background,
    not color alone).
  - No chevron when the detail opens on the same page.
  - Action rows: title "Action · Asset ID"; secondary line
    "[Inline severity badge] High impact · Mercy Hospital, no backup".
    The impact level word is text-primary; the detail is text-secondary.
    Trailing: the AI "Suggested" tag only on AI-proposed actions.
  - Order: urgency tier (severity × impact, see PRODUCT.md), then severity,
    then standard procedures before AI suggestions, then time flagged.

- Card
  - Container that groups related content: header (title), content slot,
    footer slot.
  - Booleans: Show header, Show footer.
  - Content slot preferred instances: Label + value, Divider, AI suggestion,
    charts.
  - Padding 16, section gap 12, radius md, surface fill, border stroke.

- Detail pane
  - The selected item as a mini page beside its list, not a card: about 520px
    wide, full height, no card border, a divider on its left edge, padding 24.
  - Header: action title, asset and location, and the decision buttons at the
    top right (Accept primary, Reject secondary, Escalate ghost). The reason
    field sits under the header; required to reject or escalate.
  - Sections separated by dividers, each with a heading and label/value pairs
    in a two-column grid:
    1. Why it's first (or "Why it's third of 8"): severity badge (Default),
       impact, and one line explaining the ranking.
    2. If you accept: work order crew, due date, procedure.
    3. Evidence: trend chart against the threshold, date above threshold,
       last sample.
    4. AI view, only when there is one: likely cause, confidence, track record.
  - Only three text treatments: section headings (body-strong, text-primary),
    labels (caption, text-secondary), values (body, text-primary). Severity and
    AI keep their own colors.
  - Adds what the row can't; never repeats the row.

- AI view (detail pane section)
  - Heading "AI view" with the violet sparkle; announced as AI-generated.
  - Always shows likely cause, confidence (%) and track record where
    available ("Right 9 of 10 times here").
  - Low confidence (<60%) says so in words, not just the number.

- Trend card
  - Title, today's numbers on the left (label above value), chart on the
    right. 680px wide on the Morning triage page.

- Trend tile
  - Current value (tabular-nums, with unit and time measured) + trend line.
  - Trend line: neutral (slate-600). Threshold: dashed slate line.
  - Severity color appears only on the marker where the value crosses the threshold.

- Audit row
  - Who, decision, when, and "AI followed" or "AI overridden".

- Divider
  - Horizontal or vertical; border token. Decorative only.

## Data visualization
- Every chart has a title, labeled axes and units.
- Every chart has a text summary or data table alternative.
- Never rely on color alone to tell series apart.
- Chart lines and shapes meet 3:1 contrast against their background.
- Trends show observed data; estimates and forecasts are visually distinct
  and labeled.

## AI content rules
- AI-generated content is always labeled, visually and for assistive technology.
- The interface never makes AI output look more certain than it is.
- Procedures (rule-based) and AI suggestions are always visually distinct;
  where AI adjusts a procedure, both are shown.

## Rules from experience
- Every number shows its unit, and every reading shows when it was taken.
- Containers fill; content hugs.