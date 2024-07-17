# WindAutomat

```
 __        ___           _    _         _                        _
 \ \      / (_)_ __   __| |  / \  _   _| |_ ___  _ __ ___   __ _| |_
  \ \ /\ / /| | '_ \ / _` | / _ \| | | | __/ _ \| '_ ` _ \ / _` | __|
   \ V  V / | | | | | (_| |/ ___ \ |_| | || (_) | | | | | | (_| | |_
    \_/\_/  |_|_| |_|\__,_/_/   \_\__,_|\__\___/|_| |_| |_|\__,_|\__|
```

![Architecture Diagram](docs/img/windautomat-architecture.jpg)

> The complete documentation is available at https://windreserve.github.io/windautomat


# Development

We use the [bun](https://bun.sh/) runtime for this project.

Run `bun install` to install node modules.

Running `bun start:dev` starts the development server.

## Repo Structure

```
config                  application config

db
    migrations          db migrations and logic

frontend                web frontend files

helpers                 helper functions

http                    http server

integrations            3rd party integrations
    bitwarden           bitwarden integration
    matrix              matrix integration
    proxmox             proxmox integration

modules                 os/app modules
    <module>.config     module config
    <module>.methods    exposed module rpc methods (calling functions from <module>.logic)
    <module>.logic      module logic
    <module>.schema     Db schema and types for module
    <module>.services   module dependencies

pty                     web console backend

rpc                     rpc logic

types                   global types
```

# Docs

Docs written in latex can be formatted using `bun run format:latex $FILENAME`.

## Actions

### Deploy

#### Running manually

`bun run deploy --user github-actions-runner --target 10.25.10.62`

configure passwordless sudo
`sudo visudo`

```
github-actions-runner ALL=(ALL) NOPASSWD: ALL
Defaults verifypw = any
```