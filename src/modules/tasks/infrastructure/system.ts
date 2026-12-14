import type { Clock, IdGenerator } from '../domain'

export const cryptoIdGenerator: IdGenerator = {
  next: () => crypto.randomUUID(),
}

export const systemClock: Clock = {
  now: () => new Date(),
}
