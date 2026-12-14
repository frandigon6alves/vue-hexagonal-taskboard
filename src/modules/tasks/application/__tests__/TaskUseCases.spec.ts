import { describe, expect, it } from 'vitest'
import { InvalidTaskTitleError, InvalidTransitionError, TaskNotFoundError } from '../../domain'
import { aTask, inMemoryUseCases } from '@/test/fixtures'

describe('task use cases', () => {
  it('adds a task and persists it through the repository port', async () => {
    const { useCases, repository } = inMemoryUseCases()

    const task = await useCases.addTask('Plan sprint', 'high')

    expect(task).toMatchObject({
      id: 'task-1',
      title: 'Plan sprint',
      status: 'todo',
      priority: 'high',
    })
    expect(await repository.findById('task-1')).toEqual(task)
  })

  it('does not persist anything when the domain rejects the input', async () => {
    const { useCases, repository } = inMemoryUseCases()

    await expect(useCases.addTask('   ', 'low')).rejects.toThrow(InvalidTaskTitleError)
    expect(await repository.findAll()).toEqual([])
  })

  it('lists tasks in creation order', async () => {
    const { useCases, clock } = inMemoryUseCases()
    await useCases.addTask('First', 'low')
    clock.advance(1000)
    await useCases.addTask('Second', 'low')

    expect((await useCases.listTasks()).map((task) => task.title)).toEqual(['First', 'Second'])
  })

  it('moves a task and stamps the update time', async () => {
    const { useCases, clock } = inMemoryUseCases([aTask()])
    clock.advance(60_000)

    const moved = await useCases.moveTask('task-1', 'doing')

    expect(moved.status).toBe('doing')
    expect(moved.updatedAt).toBe('2026-01-01T10:01:00.000Z')
  })

  it('refuses an invalid transition', async () => {
    const { useCases } = inMemoryUseCases([aTask()])
    await expect(useCases.moveTask('task-1', 'done')).rejects.toThrow(InvalidTransitionError)
  })

  it('renames a task', async () => {
    const { useCases } = inMemoryUseCases([aTask()])
    expect((await useCases.renameTask('task-1', 'Write more tests')).title).toBe('Write more tests')
  })

  it('removes a task', async () => {
    const { useCases, repository } = inMemoryUseCases([aTask()])
    await useCases.removeTask('task-1')
    expect(await repository.findAll()).toEqual([])
  })

  it.each(['moveTask', 'renameTask', 'removeTask'] as const)(
    '%s fails for an unknown id',
    async (name) => {
      const { useCases } = inMemoryUseCases()
      const call =
        name === 'moveTask'
          ? useCases.moveTask('missing', 'doing')
          : name === 'renameTask'
            ? useCases.renameTask('missing', 'x')
            : useCases.removeTask('missing')
      await expect(call).rejects.toThrow(TaskNotFoundError)
    },
  )
})
