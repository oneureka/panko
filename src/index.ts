import { Command, CommandConfig } from './command'
import { Task, TaskConfig } from './task'
import { Program } from './program'

export function defineTask(config: TaskConfig): Task {
  const { name, about, commands } = config
  const task = new Task({ name, about })

  if (Array.isArray(commands)) {
    for (const cfg of commands) {
      task.addCommand(new Command(cfg))
    }
  }

  return task
}

export function panko(name: string, about?: string) {
  const program = new Program({ name, about })
  program.version('1.0.1-beta.0')

  return program
}
