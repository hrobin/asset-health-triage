# Design system: Asset Health Triage

## Theme and density
- Light theme (dark theme = future work, for control-room use)
- Compact density: built for scanning dozens of rows

## Tokens (use these only, never hardcoded values)

### Neutrals
- surface: white
- surface-raised: slate-50
- border: slate-200
- text-primary: slate-900
- text-secondary: slate-600

### Accent (brand nod to GE Vernova evergreen)
- accent: teal-700 (primary buttons, selected states, focus)
- accent-subtle: teal-50 (selected row background)

### Severity (text / badge background / fill / icon)
- critical: red-700 / red-50 / red-600 / filled octagon "!"
- high: orange-700 / orange-50 / orange-500 / filled triangle "!"
- medium: amber-800 / amber-50 / amber-400 (with darker outline in charts) / diamond
- low: slate-700 / slate-100 / slate-400 / outlined circle "i"

### Severity palette is reserved
- Severity tokens are used ONLY to show severity.
- Never use them for buttons, links, accents, selection, branding, charts of
  non-severity data, or decoration.
- No other palette may reuse or approximate these hues (no other reds, oranges, ambers).
- If something isn't communicating severity, it can't use a severity color.
- Never use yellow or amber as text color.

### AI suggestion
- ai: violet-700 text / violet-50 background / violet-500 fill / sparkle icon
- Violet is used only for AI-generated content.

### Spacing (based on Fluent 2)
Based on the Fluent 2 spacing ramp (fluent2.microsoft.design/layout): 4px base unit.
- Ramp: 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48 (Fluent `size20`–`size480`).
  2, 6 and 10 are only for nudging icons into alignment, as Fluent intends.
- Cards follow Fluent 2's Card: padding equals the gap between its children.
  - Top-level cards (queue, risk detail, audit trail): large, 16px padding and gap.
  - Cards nested in a card (AI suggestion, health tile, trend chart): medium, 12px.
- Within a group (a title and its metadata): 4px. Between controls: 8px.
- List rows: 12px horizontal, 8px vertical.
- Page: 24px gutter, 16px between cards.

### Type (based on Fluent 2)
Based on the Fluent 2 web type ramp (fluent2.microsoft.design/typography), with Fluent's
sizes, line heights and weights, set in Inter instead of Segoe UI. Every text element
uses one of these six styles; there are no other sizes or weights.

| Style | Fluent 2 style | Size / line height | Weight | Use for |
|---|---|---|---|---|
| title | Title 3 | 24 / 32 | 600 | Page title; the key reading in the health tile |
| subtitle | Subtitle 2 | 16 / 22 | 600 | Card titles (Open risks, the asset name, Today's decisions) |
| body-strong | Body 1 Strong | 14 / 20 | 600 | Section headings inside cards, form labels, asset IDs in rows, buttons, error messages |
| body | Body 1 | 14 / 20 | 400 | Row text, issue, AI recommendation and reason, confirmations, empty states, inputs |
| caption-strong | Caption 1 Strong | 12 / 16 | 600 | Short labels that need emphasis at caption size: severity badges, the "Suggested" tag, "AI followed/overridden" chips, data table headers |
| caption | Caption 1 | 12 / 16 | 400 | Metadata (times, location, hints), chart labels, data table cells |

- Typeface: Inter for all text, UI and data alike. No monospace font.
- Numbers: tabular-nums everywhere data appears (sensor values, timestamps,
  counts, confidence), so digits line up in columns.
- IDs (asset IDs such as T-114, work order IDs): tabular-nums plus Inter's slashed
  zero (`zero`) and Disambiguation set (`ss02`), so 0/O and I/l/1 can't be confused.
  Use the `asset-id` utility.
- Requires the full Inter build (`inter-ui` package). Google Fonts builds of Inter,
  including `@fontsource`, strip these features.

### Radius
4px (controls, badges), 8px (cards, panels)

## Components (when to use each)

- Button
  - Primary: accent fill, white text. One per view, the main action.
  - Secondary: white with border, text-primary. Supporting actions.
  - Ghost: text only. Low-emphasis actions (e.g., "View history").
  - Decision buttons: Accept (primary), Reject (secondary), Escalate (secondary).
    Never severity colors on buttons.

- Severity badge
  - Always icon + label + color, using the severity tokens
    (e.g., critical = red-700 text on red-50, filled octagon "!", label "Critical").
  - Same size and shape for all levels; only icon, label and color change.

- AI suggestion block
  - ai background, sparkle icon, label "Suggested".
  - Always shows: the recommendation, confidence (%), and the reason ("Based on…").
  - Low confidence (<60%) says so in words, not just the number.

- List row
  - ID (asset-id), issue, severity badge, AI confidence, time flagged (tabular-nums).
  - Selected state: accent border + accent-subtle background, not color alone.

- Health tile
  - Current value (title style, tabular-nums, with unit), threshold status and when it
    was taken. No sparkline: the trend chart covers the trend.
  - Trend line: neutral (slate-600). Threshold: dashed slate line.
  - Severity color appears only on the marker where the value crosses the threshold.

- Audit row
  - Who, decision, when (timestamp in tabular-nums), and "AI followed" or "AI overridden".

## Data visualization
- Every chart has a title, labeled axes and units.
- Every chart has a text summary or data table alternative.
- Never rely on color alone to tell series apart.
- Chart lines and shapes meet 3:1 contrast against their background.

## Rules from experience
- Every number shows its unit, and every reading shows when it was taken.
- The interface never makes AI output look more certain than it is.