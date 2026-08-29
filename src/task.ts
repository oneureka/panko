import { Config as CommandConfig, Command } from './command'
import { ParseOpts, parse } from './parser'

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
  readonly command: Command

  private commands: Record<string, Command>
  private aliasMap: Record<string, string>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this.command = new Command({
      name: this.name,
      about: this.about,
      handler: () => {}
    })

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
    if (!command) {
      return
    }

    opts = command.setOpts(opts)
    const parsed = parse(argv, opts)
    command.run(parsed._, parsed)
  }

  private findCommand(name: string) {
    return this.commands[name] ?? this.commands[this.aliasMap[name]]
  }
}
