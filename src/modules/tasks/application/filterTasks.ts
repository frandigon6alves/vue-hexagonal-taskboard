import type { Task, TaskStatus } from '../domain'

export function filterTasks(tasks: readonly Task[], query: string): Task[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return [...tasks]
  return tasks.filter((task) => task.title.toLowerCase().includes(needle))
}

export function groupByStatus(tasks: readonly Task[]): Record<TaskStatus, Task[]> {
  const groups: Record<TaskStatus, Task[]> = { todo: [], doing: [], done: [] }
  for (const task of tasks) groups[task.status].push(task)
  return groups
}
