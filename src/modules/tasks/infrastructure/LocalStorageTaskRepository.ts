import { isTaskPriority, isTaskStatus, type Task, type TaskRepository } from '../domain'

export const STORAGE_KEY = 'taskboard:tasks:v1'

/** Adapter that persists tasks in the browser. Corrupt or foreign data is ignored, never trusted. */
export class LocalStorageTaskRepository implements TaskRepository {
  constructor(
    private readonly storage: Storage = window.localStorage,
    private readonly key: string = STORAGE_KEY,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.read()
  }

  async findById(id: string): Promise<Task | null> {
    return this.read().find((task) => task.id === id) ?? null
  }

  async save(task: Task): Promise<void> {
    const tasks = this.read().filter((existing) => existing.id !== task.id)
    this.write([...tasks, task])
  }

  async delete(id: string): Promise<void> {
    this.write(this.read().filter((task) => task.id !== id))
  }

  private read(): Task[] {
    const raw = this.storage.getItem(this.key)
    if (!raw) return []
    try {
      const data: unknown = JSON.parse(raw)
      return Array.isArray(data) ? data.filter(isStoredTask) : []
    } catch {
      return []
    }
  }

  private write(tasks: Task[]): void {
    this.storage.setItem(this.key, JSON.stringify(tasks))
  }
}

function isStoredTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false
  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    isTaskStatus(task.status) &&
    isTaskPriority(task.priority) &&
    typeof task.createdAt === 'string' &&
    typeof task.updatedAt === 'string'
  )
}
