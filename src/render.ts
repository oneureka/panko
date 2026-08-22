export function renderUsage(program: string, command?: string) {
  return command
    ? command === program
      ? `Usage: ${program} [options]`
      : `Usage: ${program} ${command} [options]`
    : `Usage: ${program} <command> [options]`
}

export function renderCommand(names: string[], about: string, pad: number) {
  return names.join(', ').padEnd(pad) + about
}

export function renderOption(
  short: string,
  long: string,
  help: string,
  pad: number
) {
  return (
    [short ? `-${short},` : '   ', `--${long}`].join(' ').padEnd(pad) + help
  )
}

export function renderVersion(program: string, version = 'unknown') {
  return `${program}: version ${version}`
}
