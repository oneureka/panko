import { ParseOpts, parseArgs } from './parser'
import { ParsedOpts } from './command'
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

  verbose: boolean = false
  private _version?: string
  private _usage?: string
  private _opts: ParseOpts

  private tasks: Record<string, Task>
  private aliasMap: Record<string, string>
  private globalOptions: Record<string, any>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this._version = config.version
    this.globalOptions = {}
    this.aliasMap = {}
    this.tasks = {}
    this._opts = {
      alias: {}
    }
  }

  get defaultTask() {
    const keys = Object.keys(this.tasks)
    return keys.length == 1 ? this.tasks[keys[0]] : null
  }

  version(version: string): ThisType<this> {
    this._version = version
    return this
  }

  usage(usage: string): ThisType<this> {
    this._usage = usage
    return this
  }

  addTask(task: Task): ThisType<this> {
    this.tasks[task.name] = task
    return this
  }

  invoke(args: string[], opts: ParsedOpts) {
    if (args.length === 0) {
    }

    const task = this.lookup(args[0])

    if (!task) {
      process.exitCode = 2
      console.error(`${this.name} unknown command '${args[0]}'`)
    }

    task.invoke(args, opts)
  }

  run() {
    const argv = process.argv.slice(2)
    const parsed = parseArgs(argv)

    try {
      this.defaultTask
        ? this.defaultTask.invoke(argv, this._opts)
        : this.invoke(parsed._, parsed)
    } catch (error) {
      process.exitCode = 1
      console.error(error)
    }
  }

  private lookup(taskName: string) {
    return this.tasks[taskName] ?? this.tasks[this.aliasMap[taskName]]
  }
}
