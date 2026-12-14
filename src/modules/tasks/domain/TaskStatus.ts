export const TASK_STATUSES = ['todo', 'doing', 'done'] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]

/**
 * Allowed workflow transitions. A task moves one column at a time,
 * forwards or backwards, so "todo" can never jump straight to "done".
 */
const TRANSITIONS: Record<TaskStatus, readonly TaskStatus[]> = {
  todo: ['doing'],
  doing: ['todo', 'done'],
  done: ['doing'],
}

export function canTransition(from: TaskStatus, to: TaskStatus): boolean {
  return TRANSITIONS[from].includes(to)
}

export function nextStatus(status: TaskStatus): TaskStatus | null {
  const index = TASK_STATUSES.indexOf(status)
  return TASK_STATUSES[index + 1] ?? null
}

export function previousStatus(status: TaskStatus): TaskStatus | null {
  const index = TASK_STATUSES.indexOf(status)
  return index > 0 ? (TASK_STATUSES[index - 1] ?? null) : null
}

export function isTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === 'string' && (TASK_STATUSES as readonly string[]).includes(value)
}
