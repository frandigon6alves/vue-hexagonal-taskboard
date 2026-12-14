<script setup lang="ts">
export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

const { tone = 'neutral' } = defineProps<{ tone?: BadgeTone }>()
</script>

<template>
  <span :class="['ds-badge', `ds-badge--${tone}`]"><slot /></span>
</template>

<style scoped>
.ds-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--ds-space-2);
  border-radius: var(--ds-radius-pill);
  font-size: var(--ds-font-size-sm);
  font-weight: 600;
  line-height: 1.4;
}
.ds-badge--neutral {
  background: var(--ds-color-surface-muted);
  color: var(--ds-color-text-muted);
}
.ds-badge--info {
  background: var(--ds-color-info-soft);
  color: var(--ds-color-primary);
}
.ds-badge--success {
  background: var(--ds-color-success-soft);
  color: var(--ds-color-success);
}
.ds-badge--warning {
  background: var(--ds-color-warning-soft);
  color: var(--ds-color-warning);
}
.ds-badge--danger {
  background: var(--ds-color-danger-soft);
  color: var(--ds-color-danger);
}
</style>
