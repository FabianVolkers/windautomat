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
integrations    3rd party integrations
    bitwarden   bitwarden integration
    matrix      matrix integration
    proxmox     proxmox integration

methods         rpc methods
    config      module config rpc methods
    instances   instance rpc methods
    services    module rpc methods

modules         os/app modules
    config      module config
    methods     module logic
    services    module dependencies
```

# Development

We use the [bun](https://bun.sh/) runtime for this project.

Run `bun install` to install node modules.

#### matrix-sdk-crypto-nodejs

You might see this error when starting the project:

```
Cannot find module "@matrix-org/matrix-sdk-crypto-nodejs-darwin-arm64"
```

To fix change into the `node_modules/@matrix-org/matrix-sdk-crypto-nodejs` directory and run `npm install`.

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
