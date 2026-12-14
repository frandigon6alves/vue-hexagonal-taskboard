import { createTaskUseCases, type TaskUseCases } from '@/modules/tasks/application/TaskUseCases'
import { LocalStorageTaskRepository } from '@/modules/tasks/infrastructure/LocalStorageTaskRepository'
import { cryptoIdGenerator, systemClock } from '@/modules/tasks/infrastructure/system'

/**
 * Composition root: the only place that knows which adapter plugs into which port.
 * Tests call `configureContainer` with in-memory adapters instead.
 */
export interface Container {
  tasks: TaskUseCases
}

let container: Container | null = null

export function createBrowserContainer(): Container {
  return {
    tasks: createTaskUseCases({
      repository: new LocalStorageTaskRepository(),
      ids: cryptoIdGenerator,
      clock: systemClock,
    }),
  }
}

export function configureContainer(value: Container): void {
  container = value
}

export function useContainer(): Container {
  if (!container) throw new Error('Container is not configured. Call configureContainer() first.')
  return container
}
