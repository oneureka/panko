import { Program } from './program'
export { Command } from './command'
export { Task, defineTask } from './task'
export { createProgram as program }

function createProgram(name: string, about?: string) {
  const program = new Program({ name, about })
  program.version('1.0.1-beta.0')

  return program
}
