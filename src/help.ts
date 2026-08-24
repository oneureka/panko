import { renderUsage, renderCommand, renderOption } from './render'
import { Command } from './command'

interface Config {
  name: string
  about: string
  commands: Command[]
  options: string[][]
}

export class Help {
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
    const lines = this.about ? [this.name + ' - ' + this.about] : [this.name]

    lines.push('', renderUsage(this.name))

    if (this.commands.length > 0) {
      lines.push('', 'Commands:')

      for (const command of this.commands) {
        const names = [command.name].concat(command.aliases)
        lines.push(renderCommand(names, command.about, 10))
      }
    }

    if (this.options.length > 0) {
      lines.push('', 'Options:')

      for (const option of this.options) {
        const [short, long, help] = option
        lines.push(renderOption(short, long, help, 10))
      }
    }

    return lines.join('\n')
  }
}
