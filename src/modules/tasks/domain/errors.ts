export class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = new.target.name
  }
}

export class InvalidTaskTitleError extends DomainError {}

export class InvalidTransitionError extends DomainError {}

export class TaskNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Task "${id}" was not found`)
  }
}
