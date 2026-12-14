import { createTaskUseCases } from '@/modules/tasks/application/TaskUseCases'
import type { Clock, IdGenerator, Task } from '@/modules/tasks/domain'
import { InMemoryTaskRepository } from '@/modules/tasks/infrastructure/InMemoryTaskRepository'

export function sequentialIds(prefix = 'task'): IdGenerator {
  let n = 0
  return { next: () => `${prefix}-${++n}` }
}

export function fixedClock(
  iso = '2026-01-01T10:00:00.000Z',
): Clock & { advance(ms: number): void } {
  let current = new Date(iso)
  return {
    now: () => new Date(current),
    advance(ms: number) {
      current = new Date(current.getTime() + ms)
    },
  }
}

export function aTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-1',
    title: 'Write tests',
    status: 'todo',
    priority: 'medium',
    createdAt: '2026-01-01T10:00:00.000Z',
    updatedAt: '2026-01-01T10:00:00.000Z',
    ...overrides,
  }
}

export function inMemoryUseCases(initial: Task[] = []) {
  const repository = new InMemoryTaskRepository(initial)
  const clock = fixedClock()
  const useCases = createTaskUseCases({ repository, ids: sequentialIds(), clock })
  return { repository, clock, useCases }
}
