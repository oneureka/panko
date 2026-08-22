import { type CommandConfig, Command } from './command'
import { type ParsedOpts } from './command'
import { parseArgs } from './parser'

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

  add(command: Command) {
    this.commands[command.name] = command

    for (const _alias of command.aliases) {
      this.aliasMap[_alias] = command.name
    }
  }

  invoke(args: string[], opts: ParsedOpts) {
    const command = this.lookup(args[0])

    if (command) {
      command.merge({})
      command.run(args, opts)
    }
  }

  private lookup(name: string) {
    return this.commands[name] ?? this.commands[this.aliasMap[name]]
  }
}

export function defineTask(config: TaskConfig): Task {
  const { name, about, commands } = config
  const task = new Task({ name, about })

  if (Array.isArray(commands)) {
    for (const cfg of commands) {
      task.add(new Command(cfg))
    }
  }

  return task
}
