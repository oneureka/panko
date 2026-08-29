import { type ParseOpts, parse } from './parser'
import { Option, stripDashes } from './command'
import { Command, Handler } from './command'
import { Task } from './task'
import { Help } from './help'

interface Config {
  name: string
  about?: string
  version?: string
}

export class Program {
  readonly name: string
  readonly about: string

  private _version?: string
  private _usage?: string

  private verbose = false
  private command?: Command
  private parseOpts: ParseOpts

  private tasks: Record<string, Task>
  private aliasMap: Record<string, string>
  private globalOptions: Record<string, Option>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this._version = config.version
    this.globalOptions = {}
    this.aliasMap = {}
    this.tasks = {}
    this.parseOpts = {
      alias: {}
    }
  }

  version(version: string): ThisType<this> {
    this._version = version
    return this
  }

  usage(usage: string): ThisType<this> {
    this._usage = usage
    return this
  }

  option(short: string, long: string, help: string): ThisType<this> {
    if (this.command) {
      this.command.option(short, long, help)
      return this
    }

    const key = stripDashes(short)

    this.globalOptions[key] = {
      name: stripDashes(long),
      short: key,
      help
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

  addTask(task: Task): ThisType<this> {
    this.tasks[task.name] = task
    return this
  }

  invoke(taskName: string, argv: string[]) {
    const task = this.findTask(taskName)

    if (!task) {
      console.error(`${this.name}: unknown command '${taskName}'`)
      process.exit(2)
    }

    task.invoke(argv, this.parseOpts)
  }

  run() {
    const argv = process.argv.slice(2)
    const { _: args } = parse(argv)

    try {
      if (this.command) {
        const parsed = parse(argv)
        this.command.run(args, parsed)
        return
      }

      if (args[0]) {
        this.invoke(args[0], argv)
      }
    } catch (error) {
      console.error(error)
      process.exit(1)
    }
  }

  private setOpts() {}

  private findTask(taskName: string) {
    return this.tasks[taskName] ?? this.tasks[this.aliasMap[taskName]]
  }
}
