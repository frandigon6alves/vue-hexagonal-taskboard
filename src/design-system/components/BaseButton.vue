<script setup lang="ts">
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md'

const {
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
} = defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>()
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="['ds-button', `ds-button--${variant}`, `ds-button--${size}`]"
  >
    <slot />
  </button>
</template>

<style scoped>
.ds-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ds-space-1);
  border: 1px solid transparent;
  border-radius: var(--ds-radius-sm);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s;
}
.ds-button:focus-visible {
  outline: none;
  box-shadow: var(--ds-focus-ring);
}
.ds-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ds-button--md {
  min-height: 40px;
  padding: 0 var(--ds-space-4);
  font-size: var(--ds-font-size-md);
}
.ds-button--sm {
  min-height: 32px;
  padding: 0 var(--ds-space-3);
  font-size: var(--ds-font-size-sm);
}
.ds-button--primary {
  background: var(--ds-color-primary);
  color: var(--ds-color-on-primary);
}
.ds-button--primary:hover:not(:disabled) {
  background: var(--ds-color-primary-hover);
}
.ds-button--secondary {
  background: var(--ds-color-surface);
  border-color: var(--ds-color-border);
  color: var(--ds-color-text);
}
.ds-button--secondary:hover:not(:disabled),
.ds-button--ghost:hover:not(:disabled) {
  background: var(--ds-color-surface-muted);
}
.ds-button--ghost {
  background: transparent;
  color: var(--ds-color-text-muted);
}
.ds-button--danger {
  background: transparent;
  color: var(--ds-color-danger);
}
.ds-button--danger:hover:not(:disabled) {
  background: var(--ds-color-danger-soft);
}
</style>
