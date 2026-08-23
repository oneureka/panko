export function renderUsage(name: string, command?: string) {
  return command
    ? command === name
      ? `Usage: ${name} [options]`
      : `Usage: ${name} ${command} [options]`
    : `Usage: ${name} <command> [options]`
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
  const left = short ? `-${short}, --${long}` : `    --${long}`
  return left.padEnd(pad) + help
}

export function renderVersion(name: string, version = 'unknown') {
  return `${name}: version ${version}`
}
