import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { configureContainer } from '@/app/container'
import { aTask, inMemoryUseCases } from '@/test/fixtures'
import { useTaskBoardStore } from '../useTaskBoardStore'

function setup(initial = [aTask()]) {
  const { useCases } = inMemoryUseCases(initial)
  configureContainer({ tasks: useCases })
  setActivePinia(createPinia())
  return useTaskBoardStore()
}

describe('useTaskBoardStore', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('loads tasks through the use cases', async () => {
    const store = setup()
    expect(store.loadState).toBe('idle')

    await store.load()

    expect(store.loadState).toBe('ready')
    expect(store.tasks).toHaveLength(1)
  })

  it('adds a task and reports success', async () => {
    const store = setup([])

    expect(await store.add('New task', 'low')).toBe(true)
    expect(store.columns().todo.map((task) => task.title)).toEqual(['New task'])
  })

  it('turns a domain error into a message instead of throwing', async () => {
    const store = setup([])

    expect(await store.add('  ', 'low')).toBe(false)
    expect(store.error).toBe('Title is required')
    expect(store.tasks).toEqual([])
  })

  it('moves tasks between columns and counts done tasks', async () => {
    const store = setup()
    await store.load()

    await store.move('task-1', 'doing')
    await store.move('task-1', 'done')

    expect(store.columns().done).toHaveLength(1)
    expect(store.doneCount).toBe(1)
  })

  it('filters columns by query', async () => {
    const store = setup([aTask({ id: 'a', title: 'Alpha' }), aTask({ id: 'b', title: 'Beta' })])
    await store.load()

    expect(store.columns('bet').todo.map((task) => task.id)).toEqual(['b'])
  })

  it('removes a task', async () => {
    const store = setup()
    await store.load()

    await store.remove('task-1')

    expect(store.total).toBe(0)
  })
})
