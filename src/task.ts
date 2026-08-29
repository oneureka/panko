import { Config as CommandConfig } from './command'
import { Command, Handler } from './command'
import { parse } from './parser'

export type TaskConfig = Config & {
  commands: CommandConfig[]
}

interface Config {
  name: string
  about?: string
  handler?: Handler
}

export class Task {
  readonly name: string
  readonly about: string

  private command?: Command
  private commands: Record<string, Command>
  private aliasMap: Record<string, string>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this.commands = {}
    this.aliasMap = {}

    if (config.handler) {
      this.action(config.handler)
    }
  }

  option(short: string, long: string, help: string): ThisType<this> {
    if (this.command) {
      this.command.option(short, long, help)
    }

    return this
  }

  action(handler: Handler): ThisType<this> {
    this.command = new Command({
      name: this.name,
      about: this.about,
      handler
    })

    return this
  }

  addCommand(command: Command) {
    this.commands[command.name] = command

    for (const alias of command.aliases) {
      this.aliasMap[alias] = command.name
    }
  }

  invoke(argv: string[], opts: parse.Opts) {
    const { _: args } = parse(argv)

    if (this.command) {
      const parsed = parse(argv)
      this.command.run(args, parsed)
      return
    }

    if (!args[1]) {
      return
    }

    const command = this.findCommand(args[1])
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
