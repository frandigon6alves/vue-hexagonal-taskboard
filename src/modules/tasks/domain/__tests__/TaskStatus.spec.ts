import { describe, expect, it } from 'vitest'
import { isTaskStatus, nextStatus, previousStatus } from '..'

describe('TaskStatus', () => {
  it('knows the next and previous column', () => {
    expect(nextStatus('todo')).toBe('doing')
    expect(nextStatus('doing')).toBe('done')
    expect(nextStatus('done')).toBeNull()
    expect(previousStatus('todo')).toBeNull()
    expect(previousStatus('doing')).toBe('todo')
    expect(previousStatus('done')).toBe('doing')
  })

  it('validates unknown values', () => {
    expect(isTaskStatus('doing')).toBe(true)
    expect(isTaskStatus('archived')).toBe(false)
    expect(isTaskStatus(42)).toBe(false)
  })
})
