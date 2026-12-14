<template>
  <article class="about">
    <h2>How this app is built</h2>
    <p>
      A small task board used to practise <strong>Vue 3</strong>, <strong>TypeScript</strong> and
      <strong>hexagonal architecture</strong> (ports and adapters).
    </p>
    <ul>
      <li>
        <strong>Domain</strong>: the task entity, its workflow rules and the ports it needs. Plain
        TypeScript, no Vue.
      </li>
      <li>
        <strong>Application</strong>: one use case per user intention (add, move, rename, remove,
        list).
      </li>
      <li>
        <strong>Infrastructure</strong>: adapters for the ports (localStorage, in-memory, clock, id
        generator).
      </li>
      <li><strong>UI</strong>: Vue components and a Pinia store that only call use cases.</li>
      <li><strong>Design system</strong>: tokens and base components shared by every screen.</li>
    </ul>
    <p>
      Business rules are covered by unit tests (Vitest) and user journeys by end-to-end tests
      (Cypress).
    </p>
  </article>
</template>

<style scoped>
.about {
  max-width: 68ch;
  line-height: 1.6;
}
</style>
