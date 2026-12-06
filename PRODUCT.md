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

Each impact has a level:
- **High:** a critical facility (hospital, emergency services, water treatment) with no backup.
- **Moderate:** many customers or significant capacity, with a backup or other units available.
- **Low:** standby or redundant equipment.

Rows read "[severity badge] High impact · Mercy Hospital, no backup".

## Order
The list is ordered by severity and impact together, and the reason for each position is shown in plain words. Maya can re-sort.

**Urgency matrix (illustrative).** This is a policy the utility sets, not a design decision. The prototype uses this example table (1 = first):

| Severity | High impact | Moderate impact | Low impact |
|---|---|---|---|
| Critical | 1 | 2 | 3 |
| High | 1 | 3 | 4 |
| Medium | 1 | 3 | 4 |
| Low | 3 | 4 | 5 |

Within a tier: higher severity first, then standard procedures before AI suggestions, then the longest-waiting first. A minor deviation never outranks a High-severity asset on impact alone.

## Sources
- **Standard procedure:** a rule-based action. It has no tag.
- **Suggested:** an action the AI proposed. It shows a violet "Suggested" tag.

## Morning triage (the main view)
- Header: "Morning triage", plus a caption line with the region, the number of open actions and when the data was updated.
- A trend card: today's open and critical counts beside a 30-day chart of open actions.
- The action list (full width) beside a detail pane. The pane adds what the row can't: why the action ranks where it does, what accepting does, the evidence and the AI's view.
- Today's decisions (the audit trail) below the list.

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
In list order. Impact detail comes from the asset register. T-52 comes from the Figma design; everything else about it is illustrative.

| Action | Asset | Location | Severity | Impact | Source | AI confidence |
|---|---|---|---|---|---|---|
| Take oil sample | T-31 | Mercy Substation | Medium (dissolved gas) | High: Mercy Hospital, no backup | Standard | 72% |
| Replace bushing | T-114 | Riverside | Critical | Moderate: 8,026 customers, backup available | Standard | 91% |
| Inspect tap changer | T-52 | Eastfield | Critical | Moderate: 5,743 customers, backup available | Suggested | 64% |
| Review gas analysis | T-09 | Eastfield | High | Moderate: ~3,000 customers, backup available | Standard | 76% |
| Inspect bearings | GT-3 | Northgate | High | Moderate: 140 MW, other units available | Standard | 82% |
| Check winding sensor | G-7 | Plant 2 | Medium | Low: standby unit | Standard | 54% |
| Recalibrate pressure transmitter | P-22 | — | Low | Low: redundant | Standard | 67% |
| Inspect cooling fan | CF-4 | Riverside | Low | Low: redundant fan | Suggested | 48% |
