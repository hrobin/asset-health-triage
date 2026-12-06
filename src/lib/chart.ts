import type { Metric } from '../types/action'

export interface Box {
  width: number
  height: number
  top: number
  right: number
  bottom: number
  left: number
}

/** Round axis ticks: steps of 1, 2, 2.5 or 5 × 10ⁿ covering [min, max]. */
export function niceTicks(min: number, max: number, count = 4) {
  const raw = (max - min || 1) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const norm = raw / mag
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag
  const lo = Math.floor(min / step) * step
  const hi = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let t = lo; t <= hi + step / 2; t += step) ticks.push(Number(t.toFixed(10)))
  const stepText = String(Number(step.toFixed(10)))
  const decimals = stepText.includes('.') ? stepText.split('.')[1].length : 0
  return { lo, hi, ticks, decimals }
}

/** Scales for a metric's readings and threshold inside a box, on round ticks. */
export function scaleFor(metric: Metric, box: Box) {
  const values = metric.readings.map((r) => r.value)
  if (metric.threshold !== undefined) values.push(metric.threshold)
  const { lo, hi, ticks, decimals } = niceTicks(Math.min(...values), Math.max(...values))
  const n = metric.readings.length
  const innerW = box.width - box.left - box.right
  const innerH = box.height - box.top - box.bottom
  return {
    ticks,
    decimals,
    innerW,
    x: (i: number) => box.left + (n === 1 ? innerW / 2 : (i / (n - 1)) * innerW),
    y: (v: number) => box.top + (1 - (v - lo) / (hi - lo)) * innerH,
  }
}
