import { at } from '../lib/now'
import type { Action, Metric } from '../types/action'

/** Daily readings at 06:00 for the last 14 days, oldest first. */
function daily(values: number[]): Metric['readings'] {
  return values.map((value, i) => ({ takenAt: at(values.length - 1 - i, 6), value }))
}

/**
 * Sample actions for the assets in PRODUCT.md, plus T-52 from the Figma design.
 * Severity, impact and AI confidence follow PRODUCT.md. Readings, crews, due
 * dates, procedures, likely causes and track records are illustrative, as is
 * everything about T-52 beyond its title, severity, impact and source.
 */
export const SAMPLE_ACTIONS: Action[] = [
  {
    id: 'action-t-31',
    title: 'Take oil sample',
    assetId: 'T-31',
    assetName: 'Transformer T-31',
    location: 'Mercy Substation',
    severity: 'medium',
    impact: { level: 'high', detail: 'Mercy Hospital, no backup' },
    source: 'standard',
    rankReason: 'It supplies Mercy Hospital with no backup, which outweighs its Medium severity.',
    flaggedAt: at(0, 5, 10),
    metric: {
      name: 'Total dissolved combustible gas',
      unit: 'ppm',
      decimals: 0,
      threshold: 720,
      direction: 'above',
      readings: daily([668, 675, 681, 690, 701, 712, 724, 731, 733, 735, 734, 736, 735, 737]),
    },
    workOrder: { crew: 'Riverside crew', dueAt: at(-2, 8, 30), procedure: 'Oil sampling for dissolved gas analysis' },
    ai: {
      likelyCause: 'Early overheating in the windings',
      confidence: 72,
      trackRecord: 'Right 7 of 9 times on dissolved gas here',
      recommendation: 'accept',
    },
  },
  {
    id: 'action-t-114',
    title: 'Replace bushing',
    assetId: 'T-114',
    assetName: 'Transformer T-114',
    location: 'Riverside Substation',
    severity: 'critical',
    impact: { level: 'moderate', detail: '8,026 customers, backup available' },
    source: 'standard',
    rankReason: 'Critical severity. A backup is available, so impact is Moderate.',
    flaggedAt: at(0, 5, 48),
    metric: {
      name: 'Oil temperature',
      unit: '°C',
      decimals: 1,
      threshold: 81,
      direction: 'above',
      readings: daily([77.8, 78.0, 77.9, 78.2, 78.4, 78.3, 78.7, 79.0, 79.4, 79.9, 80.3, 81.2, 81.6, 82.0]),
    },
    workOrder: { crew: 'Riverside crew', dueAt: at(-1, 8, 30), procedure: 'Bushing replacement, de-energized' },
    ai: {
      likelyCause: 'Bushing wear raising oil temperature',
      confidence: 91,
      trackRecord: 'Right 9 of 10 times on oil temperature here',
      recommendation: 'accept',
    },
  },
  {
    id: 'action-t-52',
    title: 'Inspect tap changer',
    assetId: 'T-52',
    assetName: 'Transformer T-52',
    location: 'Eastfield Substation',
    severity: 'critical',
    impact: { level: 'moderate', detail: '5,743 customers, backup available' },
    source: 'suggested',
    rankReason:
      'Critical severity with Moderate impact. Listed after standard procedures of the same urgency because the AI proposed it.',
    flaggedAt: at(0, 3, 40),
    metric: {
      name: 'Tap changer motor current',
      unit: 'A',
      decimals: 1,
      threshold: 9,
      direction: 'above',
      readings: daily([6.1, 6.0, 6.2, 6.1, 6.3, 6.4, 6.6, 6.9, 7.3, 7.8, 8.4, 9.1, 9.8, 10.4]),
    },
    workOrder: { crew: 'Eastfield crew', dueAt: at(-1, 8, 30), procedure: 'None: inspection proposed by the AI' },
    ai: {
      likelyCause: 'Worn tap changer contacts',
      confidence: 64,
      trackRecord: 'Right 4 of 6 times on tap changers',
      recommendation: 'accept',
    },
  },
  {
    id: 'action-gt-3',
    title: 'Inspect bearings',
    assetId: 'GT-3',
    assetName: 'Gas Turbine GT-3',
    location: 'Northgate',
    severity: 'high',
    impact: { level: 'moderate', detail: '140 MW, other units available' },
    source: 'standard',
    rankReason: 'High severity. Other units can cover its 140 MW, so impact is Moderate.',
    flaggedAt: at(0, 4, 12),
    metric: {
      name: 'Bearing vibration',
      unit: 'mm/s',
      decimals: 1,
      threshold: 7.1,
      direction: 'above',
      readings: daily([5.1, 5.2, 5.2, 5.4, 5.5, 5.7, 5.8, 6.0, 6.2, 6.5, 6.7, 6.9, 7.3, 7.6]),
    },
    workOrder: { crew: 'Northgate plant crew', dueAt: at(-7, 8, 0), procedure: 'Bearing inspection at the next planned outage' },
    ai: {
      likelyCause: 'Early bearing wear',
      confidence: 82,
      trackRecord: 'Right 8 of 10 times on turbine vibration',
      recommendation: 'accept',
    },
  },
  {
    id: 'action-t-09',
    title: 'Review gas analysis',
    assetId: 'T-09',
    assetName: 'Transformer T-09',
    location: 'Eastfield',
    severity: 'high',
    impact: { level: 'moderate', detail: 'About 3,000 customers, backup available' },
    source: 'standard',
    rankReason: 'High severity. A backup is available, so impact is Moderate.',
    flaggedAt: at(0, 2, 30),
    metric: {
      name: 'Total dissolved combustible gas',
      unit: 'ppm',
      decimals: 0,
      threshold: 720,
      direction: 'above',
      readings: daily([610, 615, 622, 630, 641, 650, 668, 684, 702, 715, 731, 748, 760, 772]),
    },
    workOrder: { crew: 'Eastfield crew', dueAt: at(-3, 8, 30), procedure: 'Repeat oil sample and dissolved gas analysis' },
    ai: {
      likelyCause: 'Early insulation breakdown, or a sampling error',
      confidence: 76,
      trackRecord: 'Right 6 of 8 times on dissolved gas here',
      recommendation: 'escalate',
    },
  },
  {
    id: 'action-g-7',
    title: 'Check winding sensor',
    assetId: 'G-7',
    assetName: 'Generator G-7',
    location: 'Plant 2',
    severity: 'medium',
    impact: { level: 'low', detail: 'Standby unit' },
    source: 'standard',
    rankReason: 'Medium severity on a standby unit, so impact is Low.',
    flaggedAt: at(0, 4, 55),
    metric: {
      name: 'Winding temperature',
      unit: '°C',
      decimals: 0,
      threshold: 120,
      direction: 'above',
      readings: daily([92, 93, 92, 94, 93, 92, 93, 94, 93, 92, 93, 94, 131, 93]),
    },
    workOrder: { crew: 'Plant 2 crew', dueAt: at(-7, 8, 0), procedure: 'Temperature sensor check and calibration' },
    ai: {
      likelyCause: 'A sensor fault, not a winding problem',
      confidence: 54,
      trackRecord: 'Right 3 of 5 times on sensor faults here',
      recommendation: 'reject',
    },
  },
  {
    id: 'action-p-22',
    title: 'Recalibrate pressure transmitter',
    assetId: 'P-22',
    assetName: 'Pump P-22',
    location: 'Location not recorded',
    severity: 'low',
    impact: { level: 'low', detail: 'Redundant' },
    source: 'standard',
    rankReason: 'Low severity on a redundant pump.',
    flaggedAt: at(0, 3, 20),
    metric: {
      name: 'Discharge pressure',
      unit: 'bar',
      decimals: 2,
      threshold: 5.75,
      direction: 'below',
      readings: daily([6.2, 6.18, 6.17, 6.15, 6.12, 6.1, 6.06, 6.03, 5.99, 5.95, 5.9, 5.84, 5.78, 5.71]),
    },
    workOrder: { crew: 'Instrument crew', dueAt: at(-14, 8, 0), procedure: 'Pressure transmitter calibration' },
    ai: {
      likelyCause: 'Pressure transmitter drift',
      confidence: 67,
      trackRecord: 'Right 5 of 7 times on pressure drift',
      recommendation: 'accept',
    },
  },
  {
    id: 'action-cf-4',
    title: 'Inspect cooling fan',
    assetId: 'CF-4',
    assetName: 'Cooling Fan CF-4',
    location: 'Riverside',
    severity: 'low',
    impact: { level: 'low', detail: 'Redundant fan' },
    source: 'suggested',
    rankReason:
      'Low severity on a redundant fan. Listed after standard procedures of the same urgency because the AI proposed it.',
    flaggedAt: at(0, 1, 15),
    metric: {
      name: 'Motor current',
      unit: 'A',
      decimals: 1,
      threshold: 5.5,
      direction: 'above',
      readings: daily([4.1, 4.2, 4.1, 5.9, 4.2, 4.1, 4.0, 6.1, 4.2, 4.1, 6.3, 4.2, 4.1, 4.2]),
    },
    workOrder: { crew: 'Riverside crew', dueAt: at(-14, 8, 0), procedure: 'None: inspection proposed by the AI' },
    ai: {
      likelyCause: 'A loose connection, not a motor fault',
      confidence: 48,
      trackRecord: 'Right 2 of 4 times on fan current',
      recommendation: 'accept',
    },
  },
]

/** Open actions at 06:00 each day for the last 30 days, oldest first. Illustrative. */
const TREND = [5, 6, 4, 7, 6, 5, 8, 7, 6, 6, 9, 7, 5, 6, 7, 8, 6, 5, 7, 9, 10, 8, 7, 6, 8, 7, 9, 8, 7]

/** Today's value is the number of sample actions, so the chart agrees with the list. */
export const OPEN_ACTIONS_TREND: Metric = {
  name: 'Open actions',
  unit: 'actions',
  decimals: 0,
  axisLabel: 'Date (daily count, 06:00)',
  readings: [...TREND, SAMPLE_ACTIONS.length].map((value, i, all) => ({ takenAt: at(all.length - 1 - i, 6), value })),
}
