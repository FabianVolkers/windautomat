```mermaid
---
title: WindAutomat Schema
---
erDiagram
    APPLICATION {
        varchar(36) id
        string name
        string version_available
        config_table config_table
    }
    OPERATING_SYSTEM {
        varchar(36) id
    }
    DEPLOYMENT {
        varchar(36) id
        varchar(36) software_id
        string name
        string version_installed
        bool auto_update
    }
    CONFIG_OPNSENSE {
        varchar(36) deployment_id
        varchar url
        varchar bitwarden_secret_api_key
        varchar bitwarden_secret_secret
    }
    DEPLOYMENT ||--|O CONFIG_OPNSENSE: "has config"
    CONFIG_DEBIAN {
        varchar(36) deployment_id
        string host
    }
    DEPLOYMENT ||--|O CONFIG_DEBIAN: "has config"
    CONFIG_NIXOS {
        varchar(36) deployment_id
        string host
    }
    DEPLOYMENT ||--|O CONFIG_NIXOS: "has config"
    APPLICATION ||--O{ DEPLOYMENT: "is deployed"
    OPERATING_SYSTEM ||--O{ DEPLOYMENT: "is deployed"
```
