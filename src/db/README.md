# Init DB

```sql
CREATE USER windautomat;
CREATE DB windautomat;
CREATE SCHEMA AUTHORIZATION windautomat;
```


# Schema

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
        bool includes_os_upgrade
    }
    OPERATING_SYSTEM {
        varchar(36) id
        string name
        string version_available 
    }
    DEPLOYMENT {
        varchar(36) id
        varchar(36) application_id
        varchar(36) operating_system_id
        string name
        string version_installed
        bool auto_update
    }
    CONFIG_OPNSENSE {
        varchar(36) deployment_id
        varchar url
        varchar api_key_bitwarden_secret_id
        varchar secret_bitwarden_secret_id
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
