import { TaskConfig, Task } from './task'
import { Command } from './command'
import { Program } from './program'

export function defineTask(config: TaskConfig) {
  const { name, about, commands } = config
  const task = new Task({ name, about })

  if (config.handler) {
    task.action(config.handler)
  }

  if (Array.isArray(commands)) {
    for (const cfg of commands) {
      task.addCommand(new Command(cfg))
    }
  }

  return task
}

export function panko(name: string, about?: string) {
  const program = new Program({ name, about })

  program.option('h', 'help', 'Show this help message')
  program.option('v', 'version', 'Print the version')
  program.version('1.0.1-beta.0')

  return program
}
