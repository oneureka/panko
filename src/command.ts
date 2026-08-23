import { ParseOpts } from './parser'

export type CommandConfig = Config

export type ParsedOpts = Record<string, any>

export type Handler = (args: string[], opts: ParsedOpts) => void | Promise<void>

interface Config {
  name: string
  about?: string
  aliases?: string[]
  options?: Option[]
  handler: Handler
}

interface Option {
  name: string
  type?: unknown
  short?: string
  help?: string
}

export class Command {
  readonly name: string
  readonly about: string
  readonly aliases: string[]

  private options: Option[]
  private handler: Handler

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this.aliases = config.aliases ?? []
    this.options = config.options ?? []
    this.handler = config.handler
  }

  setOpts(opts: ParseOpts) {
    for (const option of this.options) {
      if (option.name && option.short) {
        opts.alias![option.name] = option.short
      }
    }

    return opts
  }

  alias(name: string): ThisType<this> {
    this.aliases.push(name)
    return this
  }

  option(short: string, help: string): ThisType<this>
  option(short: string, long: string, help: string): ThisType<this>
  option(short: string, longOrHelp: string, help?: string): ThisType<this> {
    const long = help ? longOrHelp : undefined
    if (!help) {
      help = longOrHelp
    }

    this.options.push({
      name: strip(long),
      short: strip(short),
      help
    })

    return this
  }

  optionRows() {
    return this.options.map(({ name, short, help }) => {
      return [short, name, help] as const
    })
  }

  run(args: string[], opts: ParsedOpts) {
    return this.handler(args, opts)
  }
}

function strip(val?: string) {
  return val ? val.replace(/^\-{1,}/, '') : ''
}
