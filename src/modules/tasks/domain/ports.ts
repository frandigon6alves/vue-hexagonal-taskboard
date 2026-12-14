import type { Task } from './Task'

/**
 * Ports: what the domain needs from the outside world.
 * Adapters in `infrastructure/` implement them; the domain never imports an adapter.
 */
export interface TaskRepository {
  findAll(): Promise<Task[]>
  findById(id: string): Promise<Task | null>
  save(task: Task): Promise<void>
  delete(id: string): Promise<void>
}

export interface IdGenerator {
  next(): string
}

export interface Clock {
  now(): Date
}
