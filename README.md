# WindAutomat

```
 __        ___           _    _         _                        _
 \ \      / (_)_ __   __| |  / \  _   _| |_ ___  _ __ ___   __ _| |_
  \ \ /\ / /| | '_ \ / _` | / _ \| | | | __/ _ \| '_ ` _ \ / _` | __|
   \ V  V / | | | | | (_| |/ ___ \ |_| | || (_) | | | | | | (_| | |_
    \_/\_/  |_|_| |_|\__,_/_/   \_\__,_|\__\___/|_| |_| |_|\__,_|\__|
```

![Architecture Diagram](docs/capstone-expose/images/windautomat-architecture.jpeg)

# Structure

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

# Development

We use the [bun](https://bun.sh/) runtime for this project.

Run `bun install` to install node modules.

#### matrix-sdk-crypto-nodejs

You might see this error when starting the project:

```
Cannot find module "@matrix-org/matrix-sdk-crypto-nodejs-darwin-arm64"
```

To fix, change into the `node_modules/@matrix-org/matrix-sdk-crypto-nodejs` directory and run `npm install`.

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

## Bootstrapping machines

For the windautomat to access and control a machine, some steps are required in preparation. (This should be automated eventually).

1. Create the user windautomat on the machine
2. Generate new SSH key pair
3. ssh-copy-id public key to authorized keys
4. disable SSH password auth for user windautomat
5. Store private key in bitwarden (project = hostname/application name)
6. Add machine to DB
7. Configure passwordless sudo for windautomat user (only for required commands)

    1. apt udpate
    2. apt upgrade
    3.  - others

    ```
    windautomat ALL=(ALL) NOPASSWD:/usr/bin/apt-get update, /usr/bin/apt-get upgrade -y, /usr/bin/apt-get --simulate upgrade
    Defaults verifypw = any
    ```
