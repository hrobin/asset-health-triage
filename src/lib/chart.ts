import type { Metric } from '../types/risk'

export interface Box {
  width: number
  height: number
  top: number
  right: number
  bottom: number
  left: number
}

/** Linear scales for a metric's readings (and its threshold) inside a box. */
export function scaleFor(metric: Metric, box: Box) {
  const values = [...metric.readings.map((r) => r.value), metric.threshold]
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = (max - min) * 0.1 || 1
  const lo = min - pad
  const hi = max + pad
  const n = metric.readings.length
  const innerW = box.width - box.left - box.right
  const innerH = box.height - box.top - box.bottom
  return {
    lo,
    hi,
    x: (i: number) => box.left + (n === 1 ? innerW / 2 : (i / (n - 1)) * innerW),
    y: (v: number) => box.top + (1 - (v - lo) / (hi - lo)) * innerH,
  }
}
