import { Opts } from './parser'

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

  merge(opts: Opts) {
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
  option(short: string, long_or_help: string, _help?: string): ThisType<this> {
    const long = _help ? long_or_help : undefined
    const help = _help ?? long_or_help

    this.options.push({
      name: strip(long),
      short: strip(short),
      help
    })

    return this
  }

  lines() {
    return [[this.name, this.about]].concat(
      this.options.map(({ name, short, help }) => [
        name,
        short ?? '',
        help ?? ''
      ])
    )
  }

  run(args: string[], opts: ParsedOpts) {
    return this.handler(args, opts)
  }
}

function strip(val?: string) {
  return val ? val.replace(/^\-{1,}/, '') : ''
}
