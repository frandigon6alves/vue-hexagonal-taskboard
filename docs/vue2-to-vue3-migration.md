# Migrating a component from Vue 2 to Vue 3

This note walks through migrating a typical Vue 2 form input to the Vue 3 version used in
this project ([`BaseInput.vue`](../src/design-system/components/BaseInput.vue)). It lists the
breaking changes that come up most often in real migrations and how each one was handled.

## Before: Vue 2 (Options API)

```vue
<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <input
      :id="id"
      :value="value"
      v-bind="$attrs"
      v-on="$listeners"
      @input="$emit('input', $event.target.value)"
    />
    <p v-if="error" class="error">{{ error | capitalize }}</p>
  </div>
</template>

<script>
let uid = 0

export default {
  name: 'TextInput',
  inheritAttrs: false,
  props: {
    value: { type: String, required: true },
    label: { type: String, required: true },
    error: { type: String, default: '' },
  },
  data() {
    return { id: `text-input-${uid++}` }
  },
  filters: {
    capitalize: (text) => text.charAt(0).toUpperCase() + text.slice(1),
  },
  mounted() {
    this.$root.$on('form:reset', this.onReset)
  },
  beforeDestroy() {
    this.$root.$off('form:reset', this.onReset)
  },
  methods: {
    onReset() {
      this.$emit('input', '')
    },
  },
}
</script>
```

## After: Vue 3 (`<script setup>` + TypeScript)

```vue
<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ required: true })
const { label, error = '' } = defineProps<{ label: string; error?: string }>()

const id = useId()
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <input :id="id" v-model="model" v-bind="$attrs" :aria-invalid="error ? 'true' : undefined" />
    <p v-if="error" role="alert">{{ error }}</p>
  </div>
</template>
```

## What changed and why

| Vue 2                                    | Vue 3                                                                       | Notes                                                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `v-model` = `value` prop + `input` event | `modelValue` prop + `update:modelValue` event, written with `defineModel()` | Parents using `v-model` keep working; parents using `:value`/`@input` must be updated.                      |
| `$listeners`                             | Merged into `$attrs`                                                        | `v-on="$listeners"` is removed. With `inheritAttrs: false`, `v-bind="$attrs"` now forwards listeners too.   |
| Filters (`{{ x \| capitalize }}`)        | Removed                                                                     | Use a function or a computed value. Here the message is already formatted by the domain.                    |
| Event bus (`$root.$on` / `$off`)         | Removed (`$on`, `$off`, `$once` no longer exist)                            | Replaced by explicit state: the parent calls an exposed `reset()` (see `NewTaskForm.vue`) or a Pinia store. |
| `beforeDestroy` / `destroyed`            | `beforeUnmount` / `unmounted` (`onBeforeUnmount` in `<script setup>`)       | Not needed anymore once the event bus is gone.                                                              |
| Manual id counter                        | `useId()` (Vue 3.5)                                                         | Stable ids that are also safe for SSR hydration.                                                            |
| Options API without types                | `<script setup lang="ts">`, typed props and emits                           | Props destructuring with defaults is reactive since Vue 3.5.                                                |
| `Vue.set` / `this.$set`                  | Not needed                                                                  | Vue 3 reactivity is based on Proxies and tracks added properties.                                           |

## Migration checklist

1. Run the app on the Vue 3 migration build (`@vue/compat`) and fix the deprecation warnings component by component.
2. Replace global APIs (`new Vue`, `Vue.use`, `Vue.component`) with `createApp(App).use(...)`.
3. Replace Vuex modules with Pinia stores (setup stores, typed by inference).
4. Update `vue-router` (`new VueRouter` → `createRouter`, `mode: 'history'` → `createWebHistory()`, catch-all `*` → `/:pathMatch(.*)*`).
5. Convert components to `<script setup>` when they are touched, keeping each change small and covered by tests.
6. Move unit tests from `@vue/test-utils` v1 to v2 (`propsData` → `props`, `wrapper.destroy()` → `wrapper.unmount()`).
