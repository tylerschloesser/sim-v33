import invariant from 'tiny-invariant'

export interface SimpleVec2 {
  x: number
  y: number
}

export class Vec2 {
  readonly x: number
  readonly y: number
  constructor(v: SimpleVec2)
  constructor(x: number, y: number)
  constructor(x: number | SimpleVec2, y?: number) {
    if (typeof x === 'object') {
      this.x = x.x
      this.y = x.y
    } else {
      invariant(typeof y === 'number')
      this.x = x
      this.y = y
    }
  }

  isEqual(other: Vec2): boolean {
    if (this === other) {
      return true
    }
    return this.x === other.x && this.y === other.y
  }

  add(other: Vec2 | SimpleVec2): Vec2 {
    return new Vec2(this.x + other.x, this.y + other.y)
  }

  sub(other: Vec2 | SimpleVec2): Vec2 {
    return new Vec2(this.x - other.x, this.y - other.y)
  }

  mul(scalar: number): Vec2 {
    return new Vec2(this.x * scalar, this.y * scalar)
  }

  div(scalar: number): Vec2 {
    return new Vec2(this.x / scalar, this.y / scalar)
  }

  length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y)
  }

  map(fn: (value: number) => number): Vec2 {
    return new Vec2(fn(this.x), fn(this.y))
  }

  normalize(): Vec2 {
    const len = this.length()
    if (len === 0) {
      return Vec2.ZERO
    }
    return new Vec2(this.x / len, this.y / len)
  }

  isNonZero() {
    return this.x !== 0 && this.y !== 0
  }

  static ZERO = new Vec2(0, 0)
}
