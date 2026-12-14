import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import NewTaskForm from '../NewTaskForm.vue'

describe('NewTaskForm', () => {
  it('emits the title and priority on submit', async () => {
    const wrapper = mount(NewTaskForm)

    await wrapper.get('[data-test="new-task-title"]').setValue('Write docs')
    await wrapper.get('[data-test="new-task-priority"]').setValue('high')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.emitted('submit')).toEqual([[{ title: 'Write docs', priority: 'high' }]])
  })

  it('shows the validation error passed by the parent', () => {
    const wrapper = mount(NewTaskForm, { props: { error: 'Title is required' } })

    expect(wrapper.get('[role="alert"]').text()).toBe('Title is required')
    expect(wrapper.get('[data-test="new-task-title"]').attributes('aria-invalid')).toBe('true')
  })

  it('can be reset by the parent', async () => {
    const wrapper = mount(NewTaskForm)
    await wrapper.get('[data-test="new-task-title"]').setValue('Draft')

    wrapper.vm.reset()
    await wrapper.vm.$nextTick()

    expect((wrapper.get('[data-test="new-task-title"]').element as HTMLInputElement).value).toBe('')
  })
})
