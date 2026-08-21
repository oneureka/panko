import { Command } from './command'

interface Config {
  name: string
  about: string
  commands: Command[]
  options: string[][]
}

class Help {
  readonly name: string
  readonly about: string
  readonly commands: Command[]
  readonly options: string[][]

  constructor(config: Config) {
    this.name = config.name
    this.about = config.about
    this.commands = config.commands
    this.options = config.options
  }

  render() {
    const lines =
      (this.about ?? false) ? [this.name + '-' + this.about] : [this.name]

    lines.push(renderUsage(this.name))
    lines.push('', 'Commands:')

    for (const command of this.commands) {
      const names = [command.name].concat(command.aliases)
      lines.push(renderCommand(names, command.about, 10))
    }

    lines.push('', 'Options:')

    for (const option of this.options) {
      lines.push(renderOption(option, 10))
    }

    return lines.join('\n')
  }
}

function renderUsage(programName: string, command?: string) {
  return (command ?? false)
    ? `Usage: ${programName} ${command} [options]`
    : `Usage: ${programName} <command> [options]`
}

function renderCommand(names: string[], about: string, pad: number) {
  return names.join(', ').padEnd(pad) + about
}

function renderOption(columns: string[], pad: number) {
  const [short, name, help] = columns ?? ['', '']
  const _short = short ? `-${short},` : '   '

  return [_short, `--${name}`].join(' ').padEnd(pad) + help
}
