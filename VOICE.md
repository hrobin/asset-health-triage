# Voice and tone

Applies to every product built on this design system.

## Who we're talking to
Engineers and operators making high-stakes decisions about critical infrastructure.
They're experts, they're busy, and mistakes are costly. Respect their time and judgment.

## Principles
- Plain and specific: name the asset, the problem, the number and the unit.
- Calm, especially when it's serious. Severity is carried by the design, not by
  dramatic words.
- Lead with what matters: the key fact or action comes first.
- Honest about uncertainty: never make data or AI output sound more certain than it is.
- The human decides: we inform and recommend; we don't instruct or nag.

## Tone by situation
- Critical: calm, direct, action-first. No exclamation points.
- Routine: brief and neutral.
- Errors: what happened, why (if known), what to do next. No blame.
- Success: short confirmation. No celebration.

## AI-generated content
- Always labeled "Suggested."
- Format: recommendation, then confidence, then reason ("Based on…").
- State the evidence; never "I think" or "I believe."
- Low confidence is said in words: "Low confidence (48%). Review sensor data before acting."
- Never "the AI decided." Use "Suggested" for AI output and "Accepted by [name]"
  for human decisions.

## Words
Use: asset, risk, reading, threshold, recommend, review, escalate
Avoid: alarming words (urgent!!, danger, catastrophic), hype (smart, magic, powerful),
       vague hedges (might possibly), jargon the user wouldn't use

## Formatting
- Numbers: always with units (4°C, 82%, 14 days).
- Times: absolute with relative in context ("Dec 5, 06:12 · 3h ago").
- Sentence case for all UI text. No ALL CAPS except abbreviations.
- Buttons: verbs that say what happens ("Accept," "Escalate," not "OK" or "Submit").

## Examples
- Critical alert: "Transformer T-114 oil temperature is 4°C above normal and rising.
  Suggested: inspect within 24 hours. 91% confidence, based on 14-day trend."
- Empty state: "No open risks. Monitoring is active; new risks will appear here."
- Error: "Couldn't load sensor data for GT-3. Check your connection and try again."
- Confirmation: "Accepted. Work order WO-4471 created."
- Low confidence: "Possible sensor fault on G-7. Low confidence (54%).
  Review raw readings before deciding."