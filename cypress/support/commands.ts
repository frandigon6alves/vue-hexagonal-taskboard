/// <reference types="cypress" />

Cypress.Commands.add('getByTest', (id: string) => cy.get(`[data-test="${id}"]`))

Cypress.Commands.add('addTask', (title: string, priority: 'Low' | 'Medium' | 'High' = 'Medium') => {
  cy.getByTest('new-task-title').clear()
  cy.getByTest('new-task-title').type(title)
  cy.getByTest('new-task-priority').select(priority)
  cy.getByTest('new-task-submit').click()
  cy.contains('[data-test="task-title"]', title).should('exist')
})

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      getByTest(id: string): Chainable<JQuery<HTMLElement>>
      addTask(title: string, priority?: 'Low' | 'Medium' | 'High'): Chainable<void>
    }
  }
}

export {}
