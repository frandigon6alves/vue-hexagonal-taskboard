import {
  createTask,
  moveTask,
  renameTask,
  TaskNotFoundError,
  type Clock,
  type IdGenerator,
  type Task,
  type TaskPriority,
  type TaskRepository,
  type TaskStatus,
} from '../domain'

export interface TaskDependencies {
  repository: TaskRepository
  ids: IdGenerator
  clock: Clock
}

/**
 * Application layer: one function per user intention.
 * It orchestrates domain rules and ports and knows nothing about Vue, Pinia or storage.
 */
export function createTaskUseCases({ repository, ids, clock }: TaskDependencies) {
  async function getOrFail(id: string): Promise<Task> {
    const task = await repository.findById(id)
    if (!task) throw new TaskNotFoundError(id)
    return task
  }

  return {
    async listTasks(): Promise<Task[]> {
      const tasks = await repository.findAll()
      return [...tasks].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    },

    async addTask(title: string, priority: TaskPriority): Promise<Task> {
      const task = createTask({ id: ids.next(), title, priority, now: clock.now() })
      await repository.save(task)
      return task
    },

    async moveTask(id: string, to: TaskStatus): Promise<Task> {
      const task = moveTask(await getOrFail(id), to, clock.now())
      await repository.save(task)
      return task
    },

    async renameTask(id: string, title: string): Promise<Task> {
      const task = renameTask(await getOrFail(id), title, clock.now())
      await repository.save(task)
      return task
    },

    async removeTask(id: string): Promise<void> {
      await getOrFail(id)
      await repository.delete(id)
    },
  }
}

export type TaskUseCases = ReturnType<typeof createTaskUseCases>
