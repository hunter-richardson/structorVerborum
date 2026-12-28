import type { Comparator, SortResult } from '@/extensions/utils'

declare global {
  interface Array<T> {
    get empty(): boolean
    get random(): T
    get all(): boolean
    get any(): boolean
    get unique(): T[]

    first(predicate?: (param: T) => boolean): T | undefined
    last(predicate?: (param: T) => boolean): T | undefined
    none(predicate?: (param: T) => boolean): boolean
    count(predicate?: (param: T) => boolean): number
    union(...these: T[]): T[]
    intersection(these: T[]): T[]
    except(...these: T[]): T[]
    excludes(these?: T): boolean
    sortRecursive(...comparators: Comparator<T>[]): T[]
    clear(): void
  }
}

Array.prototype.first = function <T>(predicate?: (param: T) => boolean): T | undefined {
  //  NOSONAR: I'm doing this on purpose
  return predicate === undefined ? this[0] : this.find(predicate)
}

Array.prototype.last = function <T>(predicate?: (param: T) => boolean): T | undefined {
  //  NOSONAR: I'm doing this on purpose
  if (!predicate) return this[this.length - 1]
  for (let index = this.length - 1; index >= 0; index--) {
    if (predicate(this[Number(index)])) return this[Number(index)]
  }
  return undefined
}

Array.prototype.none = function <T>(predicate?: (param: T) => boolean): boolean {
  //  NOSONAR: I'm doing this on purpose
  return !(predicate ? this.some(predicate) : this.any)
}

Array.prototype.intersection = function <T>(these: T[]): T[] {
  //  NOSONAR: I'm doing this on purpose
  return this.filter((value: T) => these.includes(value))
}

Array.prototype.union = function <T>(these: T[]): T[] {
  //  NOSONAR: I'm doing this on purpose
  return [...new Set([...this, ...these])]
}

Array.prototype.except = function <T>(...these: T[]): T[] {
  //  NOSONAR: I'm doing this on purpose
  return this.filter((value: T) => !these.includes(value))
}

Array.prototype.excludes = function <T>(that?: T): boolean {
  //  NOSONAR: I'm doing this on purpose
  return that === undefined || !this.includes(that)
}

Array.prototype.count = function <T>(predicate?: (param: T) => boolean): number {
  //  NOSONAR: I'm doing this on purpose
  return predicate
    ? this.reduce((count: number, item: T): number => count + (predicate(item) ? 1 : 0), 0)
    : this.length
}

Array.prototype.sortRecursive = function <T>(...comparators: Comparator<T>[]): T[] {
  //  NOSONAR: I'm doing this on purpose
  const compare = (first: T, second: T): SortResult => {
    for (const comparator of comparators) {
      const result: SortResult = comparator(first, second)
      if (result !== 0) return result
    }
    return 0
  }
  return this.sort(compare)
}

Array.prototype.clear = function () {
  //  NOSONAR: I'm doing this on purpose
  this.length = 0
}

Object.defineProperty(Array.prototype, 'empty', {
  //  NOSONAR: I'm doing this on purpose
  configurable: true,
  get: function (): boolean {
    return this.length === 0
  }
})

Object.defineProperty(Array.prototype, 'random', {
  //  NOSONAR: I'm doing this on purpose
  configurable: true,
  get: function <T>(): T {
    return this[Math.floor(Math.random() * this.length)]
  } //  NOSONAR: Math.random is safe here; this is for general array picking
})

Object.defineProperty(Array.prototype, 'all', {
  //  NOSONAR: I'm doing this on purpose
  configurable: true,
  get: function <T>(): boolean {
    return this.every((value: T) => !!value)
  }
})

Object.defineProperty(Array.prototype, 'any', {
  //  NOSONAR: I'm doing this on purpose
  configurable: true,
  get: function <T>(): boolean {
    return this.some((value: T) => !!value)
  }
})

Object.defineProperty(Array.prototype, 'unique', {
  //  NOSONAR: I'm doing this on purpose
  configurable: true,
  get: function <T>(): T[] {
    return [...new Set(this)] as T[]
  }
})

export {}
