# Panko

## Installation

```bash
npm install @pi-codes/panko
```

## Usage

### Single command — `cat -n file.txt`

```ts
import { panko } from '@pi-codes/panko'

panko('cat', 'concatenate files').action((args, opts) => {
  console.log(args, opts) // args: ['file.txt'], opts: { n: true }
})
```

### Flat commands — `deno lint` / `deno task`

```ts
const deno = panko('deno', 'A secure runtime for JS/TS')

deno.command({ name: 'lint', about: 'Lint source files', handler: lint })
deno.command({ name: 'task', about: 'Run a task defined in deno.json', handler: task })
```

### Namespace + leaf — `docker image ls`

```ts
const docker = panko('docker', 'Docker engine')

const image = docker.group('image', 'Manage images')
image.action(showImages) // docker image (bare run)
image.command({ name: 'ls', about: 'List images', handler: listImages })
image.command({ name: 'rm', about: 'Remove images', handler: rmImages })
```

### Namespace with its own behavior — `git remote`

```ts
const git = panko('git')

const remote = git.group('remote', 'Manage remotes')
remote.action(listRemotes) // git remote (bare run)
remote.command({ name: 'add', about: 'Add a remote', handler: addRemote })
```

### Deep nesting — `gcloud compute instances list`

```ts
const gcloud = panko('gcloud')
gcloud.group('compute').group('instances').command({ name: 'list', handler: listInstances })
```

## License

Panko is released under the [1-clause BSD License](https://opensource.org/license/bsd-1-clause)
