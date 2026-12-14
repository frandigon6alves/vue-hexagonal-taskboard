import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import BaseBadge from '../components/BaseBadge.vue'
import BaseButton from '../components/BaseButton.vue'
import BaseInput from '../components/BaseInput.vue'

describe('BaseButton', () => {
  it('renders a button of type "button" by default, with variant and size classes', () => {
    const wrapper = mount(BaseButton, { slots: { default: 'Save' } })

    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['ds-button--primary', 'ds-button--md']),
    )
    expect(wrapper.text()).toBe('Save')
  })

  it('does not emit clicks while disabled', async () => {
    const onClick = vi.fn<() => void>()
    const wrapper = mount(BaseButton, { props: { disabled: true }, attrs: { onClick } })

    await wrapper.trigger('click')

    expect(onClick).not.toHaveBeenCalled()
  })
})

describe('BaseInput', () => {
  it('links the label to the input', () => {
    const wrapper = mount(BaseInput, { props: { modelValue: '', label: 'Name' } })
    const id = wrapper.get('input').attributes('id')

    expect(wrapper.get('label').attributes('for')).toBe(id)
  })

  it('supports v-model through defineModel', async () => {
    const wrapper = mount(BaseInput, {
      props: {
        modelValue: '',
        label: 'Name',
        'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
      },
    })

    await wrapper.get('input').setValue('Ada')

    expect(wrapper.props('modelValue')).toBe('Ada')
  })

  it('announces errors and marks the input invalid', () => {
    const wrapper = mount(BaseInput, {
      props: { modelValue: '', label: 'Name', error: 'Required' },
    })
    const input = wrapper.get('input')

    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe(
      wrapper.get('[role="alert"]').attributes('id'),
    )
  })

  it('forwards attributes to the native input, not the wrapper', () => {
    const wrapper = mount(BaseInput, {
      props: { modelValue: '', label: 'Name' },
      attrs: { 'data-test': 'x' },
    })
    expect(wrapper.get('input').attributes('data-test')).toBe('x')
  })
})

describe('BaseBadge', () => {
  it('applies the tone class', () => {
    expect(mount(BaseBadge, { props: { tone: 'warning' } }).classes()).toContain(
      'ds-badge--warning',
    )
  })
})
