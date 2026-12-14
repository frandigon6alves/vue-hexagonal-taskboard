<script setup lang="ts" generic="T extends string">
import { useId } from 'vue'

export interface SelectOption<V extends string> {
  value: V
  label: string
}

defineOptions({ inheritAttrs: false })

const model = defineModel<T>({ required: true })

const { label, options } = defineProps<{
  label: string
  options: readonly SelectOption<T>[]
}>()

const id = useId()
</script>

<template>
  <div class="ds-field">
    <label :for="id" class="ds-field__label">{{ label }}</label>
    <select :id="id" v-model="model" class="ds-field__select" v-bind="$attrs">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.ds-field {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-1);
}
.ds-field__label {
  font-size: var(--ds-font-size-sm);
  font-weight: 600;
  color: var(--ds-color-text-muted);
}
.ds-field__select {
  min-height: 40px;
  padding: 0 var(--ds-space-3);
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-sm);
  background: var(--ds-color-surface);
  color: var(--ds-color-text);
  font: inherit;
}
.ds-field__select:focus-visible {
  outline: none;
  border-color: var(--ds-color-primary);
  box-shadow: var(--ds-focus-ring);
}
</style>
