describe('Task board', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('creates a task in the "To do" column', () => {
    cy.addTask('Migrate legacy component to Vue 3', 'High')

    cy.getByTest('column-todo').within(() => {
      cy.contains('[data-test="task-title"]', 'Migrate legacy component to Vue 3').should(
        'be.visible',
      )
      cy.contains('High')
      cy.getByTest('column-count').should('have.text', '1')
    })
    cy.getByTest('new-task-title').should('have.value', '')
  })

  it('shows a validation error and creates nothing for an empty title', () => {
    cy.getByTest('new-task-submit').click()

    cy.get('[role="alert"]').should('have.text', 'Title is required')
    cy.getByTest('new-task-title').should('have.attr', 'aria-invalid', 'true')
    cy.getByTest('summary').should('contain.text', '0 of 0')
  })

  it('moves a task through the workflow and back', () => {
    cy.addTask('Write E2E tests')

    cy.getByTest('task-move-forward').click()
    cy.getByTest('column-doing').should('contain.text', 'Write E2E tests')

    cy.getByTest('task-move-forward').click()
    cy.getByTest('column-done').should('contain.text', 'Write E2E tests')
    cy.getByTest('summary').should('contain.text', '1 of 1 tasks done')

    cy.getByTest('task-move-back').click()
    cy.getByTest('column-doing').should('contain.text', 'Write E2E tests')
  })

  it('renames and deletes a task', () => {
    cy.addTask('Old name')

    cy.getByTest('task-edit').click()
    cy.getByTest('task-edit-input').clear()
    cy.getByTest('task-edit-input').type('New name')
    cy.getByTest('task-edit-save').click()
    cy.getByTest('column-todo')
      .should('contain.text', 'New name')
      .and('not.contain.text', 'Old name')

    cy.getByTest('task-delete').click()
    cy.getByTest('column-todo').should('contain.text', 'No tasks here yet.')
  })

  it('keeps tasks after a page reload (localStorage adapter)', () => {
    cy.addTask('Persist me')
    cy.getByTest('task-move-forward').click()

    cy.reload()

    cy.getByTest('column-doing').should('contain.text', 'Persist me')
  })

  it('filters by title and keeps the search in the URL', () => {
    cy.addTask('Design tokens')
    cy.addTask('Cypress setup')

    cy.getByTest('search').type('cypress')

    cy.location('search').should('eq', '?q=cypress')
    cy.getByTest('column-todo')
      .should('contain.text', 'Cypress setup')
      .and('not.contain.text', 'Design tokens')

    cy.reload()
    cy.getByTest('search').should('have.value', 'cypress')
    cy.getByTest('column-todo').should('not.contain.text', 'Design tokens')
  })
})

describe('Navigation', () => {
  it('opens the About page and shows a 404 for unknown routes', () => {
    cy.visit('/')
    cy.contains('nav a', 'About').click()
    cy.location('pathname').should('eq', '/about')
    cy.contains('h2', 'How this app is built')
    cy.title().should('contain', 'About')

    cy.visit('/does-not-exist')
    cy.contains('h2', 'Page not found')
  })
})
