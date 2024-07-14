# Security

The following security considerations have been taken into account during the development of this software.

## WindAutomat Software

-   encryption at rest for bw access token
-   all secrets stored in bitwarden secrets manager
    -   ssh private keys only kept on disk while needed
    -   different keys for each machine

## WindAutomat Deployment

-   basic auth for api access
-   firewall on windautomat host only allowing access from reverse proxy
-   deployment needs to be triggered by someone with repo access
-   database migrations need to be triggered by someone with encryption secret

## Target machines

-   passwordless sudo only for required commands
-   no ssh password login

## Development

-   only verified commits
-   only push access to company
-   PRs require reviews

```text
Insert threat model diagram
```

```text
Insert table describing steps against threats (like cybersec hand-in)
```
