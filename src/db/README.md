# Init DB

```sql
CREATE USER windautomat;
CREATE DB windautomat;
CREATE SCHEMA AUTHORIZATION windautomat;
```

```zsh
bun db:migrate
```

# Schema

```mermaid
---
title: WindAutomat Schema
---
erDiagram
    APPLICATION {
        id varchar(36)
        name string
        version_available string
        config_table config_table
        includes_os_upgrade bool
    }
    OPERATING_SYSTEM {
        id varchar(36)
        name string
        version_available string
    }
    DEPLOYMENT {
        id varchar(36)
        application_id varchar(36)
        operating_system_id varchar(36)
        name string
        version_installed string
        auto_update bool
    }
    CONFIG_OPNSENSE {
        deployment_id varchar(36)
        url varchar 
        api_key_bitwarden_secret_id varchar 
        secret_bitwarden_secret_id varchar 
    }
    DEPLOYMENT ||--|O CONFIG_OPNSENSE: "has config"
    CONFIG_DEBIAN {
        deployment_id varchar(36)
        host string
    }
    DEPLOYMENT ||--|O CONFIG_DEBIAN: "has config"
    CONFIG_NIXOS {
        deployment_id varchar(36)
        host string
    }
    DEPLOYMENT ||--|O CONFIG_NIXOS: "has config"
    APPLICATION ||--O{ DEPLOYMENT: "is deployed"
    OPERATING_SYSTEM ||--O{ DEPLOYMENT: "is deployed"
```
