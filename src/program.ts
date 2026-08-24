import { ParseOpts, parse } from './parser'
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

  invoke(taskName: string, argv: string[]) {
    const task = this.findTask(taskName)

    if (!task) {
      console.error(`${this.name}: unknown command '${taskName}'`)
      process.exit(2)
    }

    task.invoke(argv, this._opts)
  }

  run() {
    const argv = process.argv.slice(2)
    const parsed = parse(argv)

    try {
      if (this.defaultTask) {
        this.defaultTask.invoke(argv, this._opts)
      } else {
        if (parsed._[0]) {
          this.invoke(parsed._[0], argv)
        }
      }
    } catch (error) {
      console.error(error)
      process.exit(1)
    }
  }

  private findTask(taskName: string) {
    return this.tasks[taskName] ?? this.tasks[this.aliasMap[taskName]]
  }
}
