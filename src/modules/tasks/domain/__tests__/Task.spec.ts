import { describe, expect, it } from 'vitest'
import {
  createTask,
  InvalidTaskTitleError,
  InvalidTransitionError,
  moveTask,
  renameTask,
  TITLE_MAX_LENGTH,
} from '..'
import { aTask } from '@/test/fixtures'

const now = new Date('2026-02-01T09:00:00.000Z')

describe('createTask', () => {
  it('starts in "todo" with both timestamps set to now', () => {
    const task = createTask({ id: 'a', title: 'Ship it', priority: 'high', now })

    expect(task).toEqual({
      id: 'a',
      title: 'Ship it',
      status: 'todo',
      priority: 'high',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    })
  })

  it('trims and collapses whitespace in the title', () => {
    const task = createTask({ id: 'a', title: '   Review   the  PR ', priority: 'low', now })
    expect(task.title).toBe('Review the PR')
  })

  it.each(['', '    '])('rejects an empty title (%j)', (title) => {
    expect(() => createTask({ id: 'a', title, priority: 'low', now })).toThrow(
      InvalidTaskTitleError,
    )
  })

  it(`rejects a title longer than ${TITLE_MAX_LENGTH} characters`, () => {
    const title = 'x'.repeat(TITLE_MAX_LENGTH + 1)
    expect(() => createTask({ id: 'a', title, priority: 'low', now })).toThrow(
      InvalidTaskTitleError,
    )
  })

  it(`accepts a title of exactly ${TITLE_MAX_LENGTH} characters`, () => {
    const title = 'x'.repeat(TITLE_MAX_LENGTH)
    expect(createTask({ id: 'a', title, priority: 'low', now }).title).toHaveLength(
      TITLE_MAX_LENGTH,
    )
  })
})

describe('moveTask', () => {
  it.each([
    ['todo', 'doing'],
    ['doing', 'done'],
    ['doing', 'todo'],
    ['done', 'doing'],
  ] as const)('allows %s → %s', (from, to) => {
    const moved = moveTask(aTask({ status: from }), to, now)
    expect(moved.status).toBe(to)
    expect(moved.updatedAt).toBe(now.toISOString())
  })

  it.each([
    ['todo', 'done'],
    ['done', 'todo'],
    ['todo', 'todo'],
  ] as const)('forbids %s → %s', (from, to) => {
    expect(() => moveTask(aTask({ status: from }), to, now)).toThrow(InvalidTransitionError)
  })

  it('does not mutate the original task', () => {
    const task = aTask({ status: 'todo' })
    moveTask(task, 'doing', now)
    expect(task.status).toBe('todo')
  })
})

describe('renameTask', () => {
  it('applies the same title rules as creation', () => {
    expect(renameTask(aTask(), '  New   name ', now).title).toBe('New name')
    expect(() => renameTask(aTask(), ' ', now)).toThrow(InvalidTaskTitleError)
  })
})
