// src/lib/smoothing.ts

/**
 * Applies a low-pass filter to a stream of values.
 * @param currentValue The new value to incorporate.
 * @param previousValue The previous filtered value.
 * @param factor The smoothing factor (alpha), a value between 0 and 1.
 *               A lower factor means more smoothing.
 * @returns The new smoothed value.
 */
export function lowPassFilter(currentValue: number, previousValue: number | null, factor: number): number {
  if (previousValue === null) {
    return currentValue;
  }
  return factor * currentValue + (1 - factor) * previousValue;
}

/**
 * Smooths the transition between two angles, accounting for wraparound (e.g., from 359 to 1 degree).
 * @param newAngle The new angle.
 * @param previousAngle The previous smoothed angle.
 * @param factor The smoothing factor.
 * @returns The new smoothed angle.
 */
export function smoothAngle(newAngle: number, previousAngle: number | null, factor: number): number {
  if (previousAngle === null) {
    return newAngle;
  }

  let delta = newAngle - previousAngle;

  // Adjust for wraparound
  if (delta > 180) {
    delta -= 360;
  } else if (delta < -180) {
    delta += 360;
  }

  const smoothed = previousAngle + factor * delta;
  
  // Normalize to 0-360 range
  return (smoothed + 360) % 360;
}
