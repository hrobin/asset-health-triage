# Product: Asset Health Triage

## User
Maya, a reliability engineer at a regional utility. Each morning she reviews
20–40 risks that equipment monitoring flagged overnight (transformers, gas turbines,
generators, pumps).

## Job
Decide, for each risk, whether to:
- Accept: real issue, create a work order
- Reject: false alarm, with a reason
- Escalate: unsure or high stakes, send to a senior engineer

First 30 seconds: see what's most severe and what the AI recommends, and know how much
to trust it.

## AI's role
Suggests the likely cause and next step, with confidence and evidence.
Maya always decides. Every decision is recorded in the audit trail.

## Layout
- Left: triage queue (risk list), sorted by severity, then time flagged.
- Right: detail for the selected risk: AI suggestion, health tile and trend chart,
  decision buttons with a reason field.
- Below the detail: today's audit trail.

## Sample data
Realistic utility assets, e.g.:
- Transformer T-114, Riverside Substation: oil temperature 4°C above normal (critical, 91%)
- Gas Turbine GT-3, Unit 2: vibration trending up, possible bearing wear (high, 82%)
- Generator G-7: winding temperature spike, possible sensor fault (medium, 54%)
- Pump P-22: pressure drift (low, 67%)
- Transformer T-09: dissolved gas levels elevated (high, 76%)
- Cooling Fan CF-4: intermittent current draw (low, 48%)