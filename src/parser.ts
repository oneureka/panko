import parser from 'minimist'

export type ParseOpts = parser.Opts

export function parseArgs(args: string[], opts?: ParseOpts) {
  return parser(args, opts)
}
