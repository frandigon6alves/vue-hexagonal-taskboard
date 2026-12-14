import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useContainer } from '@/app/container'
import { filterTasks, groupByStatus } from '../../application/filterTasks'
import { DomainError, type Task, type TaskPriority, type TaskStatus } from '../../domain'

type LoadState = 'idle' | 'loading' | 'ready' | 'error'

/**
 * UI state only. Business rules live in the domain; the store calls use cases
 * and keeps a reactive copy of the result for the components.
 */
export const useTaskBoardStore = defineStore('taskBoard', () => {
  const { tasks: useCases } = useContainer()

  const tasks = ref<Task[]>([])
  const loadState = ref<LoadState>('idle')
  const error = ref<string | null>(null)

  const total = computed(() => tasks.value.length)
  const doneCount = computed(() => tasks.value.filter((task) => task.status === 'done').length)

  function columns(query = ''): Record<TaskStatus, Task[]> {
    return groupByStatus(filterTasks(tasks.value, query))
  }

  async function run(action: () => Promise<void>): Promise<boolean> {
    error.value = null
    try {
      await action()
      return true
    } catch (cause) {
      if (cause instanceof DomainError) {
        error.value = cause.message
        return false
      }
      throw cause
    }
  }

  async function load(): Promise<void> {
    loadState.value = 'loading'
    try {
      tasks.value = await useCases.listTasks()
      loadState.value = 'ready'
    } catch {
      loadState.value = 'error'
      error.value = 'Could not load your tasks.'
    }
  }

  function replace(task: Task): void {
    tasks.value = tasks.value.map((existing) => (existing.id === task.id ? task : existing))
  }

  const add = (title: string, priority: TaskPriority) =>
    run(async () => {
      tasks.value = [...tasks.value, await useCases.addTask(title, priority)]
    })

  const move = (id: string, to: TaskStatus) =>
    run(async () => replace(await useCases.moveTask(id, to)))

  const rename = (id: string, title: string) =>
    run(async () => replace(await useCases.renameTask(id, title)))

  const remove = (id: string) =>
    run(async () => {
      await useCases.removeTask(id)
      tasks.value = tasks.value.filter((task) => task.id !== id)
    })

  function clearError(): void {
    error.value = null
  }

  return {
    tasks,
    loadState,
    error,
    total,
    doneCount,
    columns,
    load,
    add,
    move,
    rename,
    remove,
    clearError,
  }
})
