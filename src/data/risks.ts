import { at } from '../lib/now'
import type { Metric, Risk } from '../types/risk'

/** Daily readings at 06:00 for the last 14 days, oldest first. */
function daily(values: number[]): Metric['readings'] {
  return values.map((value, i) => ({ takenAt: at(values.length - 1 - i, 6), value }))
}

/** Sample data from PRODUCT.md. Readings are illustrative, not real telemetry. */
export const SAMPLE_RISKS: Risk[] = [
  {
    id: 'risk-t-114',
    assetId: 'T-114',
    assetName: 'Transformer T-114',
    location: 'Riverside Substation',
    issue: 'Oil temperature 4°C above normal',
    severity: 'critical',
    flaggedAt: at(0, 5, 48),
    metric: {
      name: 'Oil temperature',
      unit: '°C',
      decimals: 1,
      threshold: 81,
      direction: 'above',
      readings: daily([77.8, 78.0, 77.9, 78.2, 78.4, 78.3, 78.7, 79.0, 79.4, 79.9, 80.3, 81.2, 81.6, 82.0]),
    },
    suggestion: {
      recommendation: 'accept',
      nextStep: 'Create a work order to inspect within 24 hours.',
      confidence: 91,
      reason: 'Based on 14-day trend: oil temperature has risen every few days and passed the 81.0°C threshold on Dec 3.',
    },
  },
  {
    id: 'risk-gt-3',
    assetId: 'GT-3',
    assetName: 'Gas Turbine GT-3',
    location: 'Unit 2',
    issue: 'Vibration trending up, possible bearing wear',
    severity: 'high',
    flaggedAt: at(0, 4, 12),
    metric: {
      name: 'Bearing vibration',
      unit: 'mm/s',
      decimals: 1,
      threshold: 7.1,
      direction: 'above',
      readings: daily([5.1, 5.2, 5.2, 5.4, 5.5, 5.7, 5.8, 6.0, 6.2, 6.5, 6.7, 6.9, 7.3, 7.6]),
    },
    suggestion: {
      recommendation: 'accept',
      nextStep: 'Create a work order for a bearing inspection at the next planned outage.',
      confidence: 82,
      reason: 'Based on vibration rising 49% over 14 days, a pattern typical of early bearing wear.',
    },
  },
  {
    id: 'risk-t-09',
    assetId: 'T-09',
    assetName: 'Transformer T-09',
    location: 'Northgate Substation',
    issue: 'Dissolved gas levels elevated',
    severity: 'high',
    flaggedAt: at(0, 2, 30),
    metric: {
      name: 'Total dissolved combustible gas',
      unit: 'ppm',
      decimals: 0,
      threshold: 720,
      direction: 'above',
      readings: daily([610, 615, 622, 630, 641, 650, 668, 684, 702, 715, 731, 748, 760, 772]),
    },
    suggestion: {
      recommendation: 'escalate',
      nextStep: 'Send to a senior engineer to review the dissolved gas analysis.',
      confidence: 76,
      reason: 'Based on gas levels above threshold since Dec 2. The pattern fits both early insulation breakdown and a sampling error.',
    },
  },
  {
    id: 'risk-g-7',
    assetId: 'G-7',
    assetName: 'Generator G-7',
    location: 'Unit 1',
    issue: 'Winding temperature spike, possible sensor fault',
    severity: 'medium',
    flaggedAt: at(0, 4, 55),
    metric: {
      name: 'Winding temperature',
      unit: '°C',
      decimals: 0,
      threshold: 120,
      direction: 'above',
      readings: daily([92, 93, 92, 94, 93, 92, 93, 94, 93, 92, 93, 94, 131, 93]),
    },
    suggestion: {
      recommendation: 'reject',
      nextStep: 'Likely a sensor fault, not a winding problem. Review raw readings before deciding.',
      confidence: 54,
      reason: 'Based on a single 131°C reading on Dec 4, with readings before and after near 93°C.',
    },
  },
  {
    id: 'risk-p-22',
    assetId: 'P-22',
    assetName: 'Pump P-22',
    location: 'Cooling water system',
    issue: 'Pressure drift',
    severity: 'low',
    flaggedAt: at(0, 3, 20),
    metric: {
      name: 'Discharge pressure',
      unit: 'bar',
      decimals: 2,
      threshold: 5.75,
      direction: 'below',
      readings: daily([6.2, 6.18, 6.17, 6.15, 6.12, 6.1, 6.06, 6.03, 5.99, 5.95, 5.9, 5.84, 5.78, 5.71]),
    },
    suggestion: {
      recommendation: 'accept',
      nextStep: 'Create a work order to recalibrate the pressure transmitter.',
      confidence: 67,
      reason: 'Based on a steady 8% drop over 14 days with no change in flow rate.',
    },
  },
  {
    id: 'risk-cf-4',
    assetId: 'CF-4',
    assetName: 'Cooling Fan CF-4',
    location: 'Transformer T-114 cooling bank',
    issue: 'Intermittent current draw',
    severity: 'low',
    flaggedAt: at(0, 1, 15),
    metric: {
      name: 'Motor current',
      unit: 'A',
      decimals: 1,
      threshold: 5.5,
      direction: 'above',
      readings: daily([4.1, 4.2, 4.1, 5.9, 4.2, 4.1, 4.0, 6.1, 4.2, 4.1, 6.3, 4.2, 4.1, 4.2]),
    },
    suggestion: {
      recommendation: 'reject',
      nextStep: 'Likely a loose connection rather than a motor fault. Review raw readings before deciding.',
      confidence: 48,
      reason: 'Based on 3 short spikes in 14 days, each back to normal by the next reading.',
    },
  },
]
