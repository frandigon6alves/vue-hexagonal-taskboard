import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { aTask } from '@/test/fixtures'
import TaskCard from '../TaskCard.vue'

describe('TaskCard', () => {
  it('shows the title and priority', () => {
    const wrapper = mount(TaskCard, { props: { task: aTask({ title: 'Ship', priority: 'high' }) } })

    expect(wrapper.get('[data-test="task-title"]').text()).toBe('Ship')
    expect(wrapper.text()).toContain('High')
  })

  it('offers only the moves the workflow allows', () => {
    const todo = mount(TaskCard, { props: { task: aTask({ status: 'todo' }) } })
    expect(todo.find('[data-test="task-move-back"]').exists()).toBe(false)
    expect(todo.get('[data-test="task-move-forward"]').text()).toContain('In progress')

    const done = mount(TaskCard, { props: { task: aTask({ status: 'done' }) } })
    expect(done.find('[data-test="task-move-forward"]').exists()).toBe(false)
    expect(done.get('[data-test="task-move-back"]').text()).toContain('In progress')
  })

  it('emits move and remove events', async () => {
    const wrapper = mount(TaskCard, { props: { task: aTask({ status: 'doing' }) } })

    await wrapper.get('[data-test="task-move-forward"]').trigger('click')
    await wrapper.get('[data-test="task-move-back"]').trigger('click')
    await wrapper.get('[data-test="task-delete"]').trigger('click')

    expect(wrapper.emitted('move')).toEqual([['done'], ['todo']])
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })

  it('renames inline and emits the new title', async () => {
    const wrapper = mount(TaskCard, { props: { task: aTask() } })

    await wrapper.get('[data-test="task-edit"]').trigger('click')
    await wrapper.get('[data-test="task-edit-input"]').setValue('Renamed')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.emitted('rename')).toEqual([['Renamed']])
    expect(wrapper.find('form').exists()).toBe(false)
  })
})
