import { type CommandConfig, Command } from './command'
import { ParseOpts, parseArgs } from './parser'

export type TaskConfig = Config & {
  commands: CommandConfig[]
}

interface Config {
  name: string
  about?: string
}

export class Task {
  readonly name: string
  readonly about: string

  private commands: Record<string, Command>
  private aliasMap: Record<string, string>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this.commands = {}
    this.aliasMap = {}
  }

  addCommand(command: Command) {
    this.commands[command.name] = command

    for (const alias of command.aliases) {
      this.aliasMap[alias] = command.name
    }
  }

  invoke(argv: string[], opts: ParseOpts) {
    const command = this.findCommand(argv[0])

    if (command) {
      opts = command.setOpts(opts)
      const parsed = parseArgs(argv, opts)
      command.run(parsed._, parsed)
    }
  }

  private findCommand(name: string) {
    return this.commands[name] ?? this.commands[this.aliasMap[name]]
  }
}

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
