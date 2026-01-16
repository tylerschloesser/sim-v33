export interface Interpolated<T> {
  current: T
  target: T
}

export function initInterpolated<T>(
  value: T,
): Interpolated<T> {
  return {
    current: value,
    target: value,
  }
}
