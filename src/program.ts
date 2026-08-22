import { Opts, parseArgs } from './parser'
import { ParsedOpts } from './command'
import { Task } from './task'

interface Config {
  name: string
  about?: string
  version?: string
}

export class Program {
  readonly name: string
  readonly about: string
  readonly version: string

  verbose: boolean = false
  single: boolean = false
  parseOpts: Opts
  _usage: string

  private tasks: Record<string, Task>
  private aliasMap: Record<string, string>
  private globalOptions: Record<string, any>

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about
    this.version = config.version
    this.globalOptions = {}
    this.aliasMap = {}
    this.tasks = {}
    this.parseOpts = {
      alias: {}
    }
  }

  get defaultTask() {
    const keys = Object.keys(this.tasks)
    return keys.length == 1 ? this.tasks[keys[0]] : null
  }

  addTask(task: Task): ThisType<this> {
    this.tasks[task.name] = task
    return this
  }

  invoke(args: string[], opts: ParsedOpts) {
    const task = this.lookup(args[0])
    task && task.invoke(args, opts)
  }

  run() {
    const argv = process.argv.slice(2)
    const { _: args, ...opts } = parseArgs(argv)

    try {
      this.defaultTask
        ? this.defaultTask.invoke(args, opts)
        : this.invoke(args, opts)
    } catch (error) {
      console.error(error)
    }
  }

  private lookup(taskName: string) {
    return this.tasks[taskName] ?? this.tasks[this.aliasMap[taskName]]
  }
}
