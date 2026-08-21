import { Program } from './program'
export { Command } from './command'
export { Task, defineTask } from './task'
export { createProgram as program }

function createProgram(name: string) {
  const version = '1.0.1-beta.0'
  const program = new Program({ name })

  return program
}
