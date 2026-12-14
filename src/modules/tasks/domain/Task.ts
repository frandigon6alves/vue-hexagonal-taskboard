import { InvalidTaskTitleError, InvalidTransitionError } from './errors'
import type { TaskPriority } from './TaskPriority'
import { canTransition, type TaskStatus } from './TaskStatus'

export const TITLE_MAX_LENGTH = 80

/** Immutable task entity. Every change returns a new object. */
export interface Task {
  readonly id: string
  readonly title: string
  readonly status: TaskStatus
  readonly priority: TaskPriority
  readonly createdAt: string
  readonly updatedAt: string
}

export interface CreateTaskProps {
  id: string
  title: string
  priority: TaskPriority
  now: Date
}

export function normalizeTitle(raw: string): string {
  const title = raw.trim().replace(/\s+/g, ' ')
  if (title.length === 0) {
    throw new InvalidTaskTitleError('Title is required')
  }
  if (title.length > TITLE_MAX_LENGTH) {
    throw new InvalidTaskTitleError(`Title must be at most ${TITLE_MAX_LENGTH} characters`)
  }
  return title
}

export function createTask({ id, title, priority, now }: CreateTaskProps): Task {
  const timestamp = now.toISOString()
  return {
    id,
    title: normalizeTitle(title),
    status: 'todo',
    priority,
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

export function moveTask(task: Task, to: TaskStatus, now: Date): Task {
  if (!canTransition(task.status, to)) {
    throw new InvalidTransitionError(`Cannot move a task from "${task.status}" to "${to}"`)
  }
  return { ...task, status: to, updatedAt: now.toISOString() }
}

export function renameTask(task: Task, title: string, now: Date): Task {
  return { ...task, title: normalizeTitle(title), updatedAt: now.toISOString() }
}
