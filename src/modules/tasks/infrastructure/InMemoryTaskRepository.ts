import type { Task, TaskRepository } from '../domain'

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>()

  constructor(initial: readonly Task[] = []) {
    for (const task of initial) this.tasks.set(task.id, task)
  }

  async findAll(): Promise<Task[]> {
    return [...this.tasks.values()]
  }

  async findById(id: string): Promise<Task | null> {
    return this.tasks.get(id) ?? null
  }

  async save(task: Task): Promise<void> {
    this.tasks.set(task.id, task)
  }

  async delete(id: string): Promise<void> {
    this.tasks.delete(id)
  }
}
