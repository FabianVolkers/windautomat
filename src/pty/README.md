# PTY

Currently, node-pty is not working under bun as it relies on V8 C++ APIs from a different JS engine. An issue to support these is open: https://github.com/oven-sh/bun/issues/4290.

As a workaround, botchUpPty by C-H-F is used. This relies on the unbuffer command from the expect package.

To install on MacOS:

```zsh
brew install expect
```
