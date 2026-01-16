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

export function setInterpolatedCurrent<T>(
  interpolated: Interpolated<T>,
  value: T,
) {
  interpolated.current = value
  interpolated.target = value
}

export function setInterpolatedTarget<T>(
  interpolated: Interpolated<T>,
  value: T,
) {
  interpolated.target = value
}
