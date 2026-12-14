import { describe, expect, it } from 'vitest'
import { filterTasks, groupByStatus } from '../filterTasks'
import { aTask } from '@/test/fixtures'

const tasks = [
  aTask({ id: '1', title: 'Migrate Vue 2 component', status: 'todo' }),
  aTask({ id: '2', title: 'Write Cypress test', status: 'doing' }),
  aTask({ id: '3', title: 'Review design tokens', status: 'done' }),
]

describe('filterTasks', () => {
  it('matches the title case-insensitively', () => {
    expect(filterTasks(tasks, '  cypress ').map((task) => task.id)).toEqual(['2'])
  })

  it('returns every task for an empty query', () => {
    expect(filterTasks(tasks, '')).toHaveLength(3)
  })
})

describe('groupByStatus', () => {
  it('puts each task in its column', () => {
    const groups = groupByStatus(tasks)
    expect(groups.todo.map((task) => task.id)).toEqual(['1'])
    expect(groups.doing.map((task) => task.id)).toEqual(['2'])
    expect(groups.done.map((task) => task.id)).toEqual(['3'])
  })
})
