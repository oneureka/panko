import { parse } from './parser'

export type ParsedOpts = Record<string, any>

export type Handler = (args: string[], opts: ParsedOpts) => void | Promise<void>

export interface Config {
  name: string
  about?: string
  aliases?: string[]
  options?: Option[]
  handler: Handler
}

export interface Option {
  name: string
  type?: unknown
  short?: string
  help?: string
}

export class Command {
  readonly name: string
  readonly about: string
  readonly aliases: string[]
  readonly options: Option[]
  readonly handler: Handler

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about ?? ''
    this.aliases = config.aliases ?? []
    this.options = config.options ?? []
    this.handler = config.handler
  }

  setOpts(opts: parse.Opts) {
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
      name: stripDashes(long),
      short: stripDashes(short),
      help
    })

    return this
  }

  optionRows() {
    return this.options.map(
      (option) => [option.short, option.name, option.help] as const
    )
  }

  run(args: string[], opts: ParsedOpts) {
    return this.handler(args, opts)
  }
}

export function stripDashes(val?: string) {
  return val ? val.replace(/^\-{1,}/, '') : ''
}
