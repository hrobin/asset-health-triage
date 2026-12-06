# Product: Asset Health Triage

## User
**Maya, reliability engineer.** She owns one region: about 40 substations, 3 plants and roughly 1,200 assets. Each morning she sees 20–40 overnight risks across 10–25 sites. She's a domain expert and skeptical of tools that overstate what they know.

Secondary audiences: plant managers and maintenance planners.

## Job
For each risk, Maya decides: **Accept** (act on it), **Reject** (no action, with a reason) or **Escalate** (send to a central asset specialist).

## Time budget
Triage is the start of her day. Target: 20–30 minutes for the whole list, with most risks decided in under a minute.

## AI's role
The AI suggests a likely cause and a next step, with its confidence, the evidence and its track record. Maya decides. Every decision is recorded in an audit trail.

## Severity (condition only)
Severity describes the asset's condition, nothing else.
- **Critical:** past the alarm threshold or deteriorating rapidly; failure plausible within hours to days.
- **High:** clearly abnormal and trending worse; needs action soon.
- **Medium:** abnormal but stable; schedule action.
- **Low:** minor deviation; monitor.

## Impact (from the asset register)
Impact describes what's affected if the asset fails: critical facilities served, customers served, and whether a backup exists. It's a recorded fact from the asset register, not an AI estimate.

## Order
The list is ordered by severity and impact together, and the reason for each position is shown in plain words. Maya can re-sort.

## Design principles
**North star:** Maya can trust what she sees, understand why it matters, and act on what matters most, fast.

In priority order:

1. **Trust at a glance.** The first thing she sees is grounded in facts she can verify. Sources and certainty are visible without digging.
2. **Accurate, never overstated.** Show uncertainty honestly. Never present an estimate as a fact or a guess as a certainty.
3. **Severity and impact, side by side.** Always show both. A medium-severity issue at a hospital with no backup can matter more than a critical one with redundancy. Test: can Maya tell why an item ranks where it does without opening it?
4. **Evidence in layers.** Summary first, then the reason, then the full evidence, available when she wants it and never in the way.
5. **What matters most, first and fastest.** The most urgent items lead, and common decisions take one step. Test: a full triage in 20–30 minutes.
6. **The human decides.** The AI suggests; Maya acts. Every decision can be undone, and she can turn AI suggestions off.
7. **Calibrated trust in AI.** Show the AI's track record so trust matches its real accuracy. Make suggestions quick to validate, easy to act on or undo, and learn from her rejections. Any autonomy is earned and opt-in.
8. **Reliable and predictable.** The same situation looks and behaves the same way every time. No surprises.

## Sample data
| Asset | Location | Severity | Impact | AI confidence |
|---|---|---|---|---|
| T-114 | Riverside | Critical | ~8,000 customers, backup available | 91% |
| T-31 | Mercy Substation | Medium (dissolved gas) | Supplies Mercy Hospital, no backup | 72% |
| GT-3 | Northgate | High | 140 MW, other units available | 82% |
| T-09 | Eastfield | High | ~3,000 customers, backup available | 76% |
| G-7 | Plant 2 | Medium | Standby unit | 54% |
| P-22 | — | Low | Redundant | 67% |
| CF-4 | Riverside | Low | Redundant fan | 48% |