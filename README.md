# WindAutomat

```
 __        ___           _    _         _                        _
 \ \      / (_)_ __   __| |  / \  _   _| |_ ___  _ __ ___   __ _| |_
  \ \ /\ / /| | '_ \ / _` | / _ \| | | | __/ _ \| '_ ` _ \ / _` | __|
   \ V  V / | | | | | (_| |/ ___ \ |_| | || (_) | | | | | | (_| | |_
    \_/\_/  |_|_| |_|\__,_/_/   \_\__,_|\__\___/|_| |_| |_|\__,_|\__|
```

```mermaid
block-beta
columns 2
    block:windautomat:2
        columns 3
        database[("Database")]
        space
        jsonrpc["JSON-RPC API"]
        space
        matrixconnector["Matrix notifier"]
    end
    windautomat space space bitwarden["Bitwarden Secrets Manager"] matrix["Matrix"]
    windautomat -- "Retrieves Secrets" --> bitwarden
    matrixconnector -- "Send Notification" --> matrix
    matrix -- "trigger update" --> jsonrpc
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