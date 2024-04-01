```mermaid
---
title: WindAutomat Schema
---
erDiagram
    SERVICE {
        varchar(36) id
        string name
        string version_available
        config_table config_table
    }
    INSTANCE {
        varchar(36) id
        varchar(36) service_id
        string name
        string version_installed
        bool auto_update
    }
    CONFIG_OPNSENSE {
        varchar(36) instance_id
        varchar url
        varchar bitwarden_secret_api_key
        varchar bitwarden_secret_secret
    }
    INSTANCE ||--|O CONFIG_OPNSENSE: "has config"
    CONFIG_DEBIAN {
        varchar(36) instance_id
        string host
    }
    INSTANCE ||--|O CONFIG_DEBIAN: "has config"
    CONFIG_NIXOS {
        varchar(36) instance_id
        string host
    }
    INSTANCE ||--|O CONFIG_NIXOS: "has config"
    SERVICE ||--O{ INSTANCE: "is instance of"
```
