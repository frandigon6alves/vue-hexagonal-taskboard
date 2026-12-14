import { beforeEach, describe, expect, it } from 'vitest'
import { LocalStorageTaskRepository, STORAGE_KEY } from '../LocalStorageTaskRepository'
import { aTask } from '@/test/fixtures'

describe('LocalStorageTaskRepository', () => {
  beforeEach(() => localStorage.clear())

  it('saves, updates, finds and deletes tasks', async () => {
    const repository = new LocalStorageTaskRepository(localStorage)

    await repository.save(aTask())
    await repository.save(aTask({ title: 'Updated' }))

    expect(await repository.findAll()).toEqual([aTask({ title: 'Updated' })])
    expect(await repository.findById('task-1')).toMatchObject({ title: 'Updated' })

    await repository.delete('task-1')
    expect(await repository.findById('task-1')).toBeNull()
  })

  it('ignores corrupt JSON instead of crashing', async () => {
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(await new LocalStorageTaskRepository(localStorage).findAll()).toEqual([])
  })

  it('drops stored entries that are not valid tasks', async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([aTask(), { id: 'x', status: 'archived' }, null]),
    )
    expect(await new LocalStorageTaskRepository(localStorage).findAll()).toEqual([aTask()])
  })
})
