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
        config_table varchar
        includes_os_upgrade bool
    }
    CONFIG_TABLE {
        name varchar "name of config table"
    }
    OPERATING_SYSTEM {
        id varchar(36)
        name string
        version_available string
    }
    DEPLOYMENT {
        id varchar(36)
        application_id varchar(36)
        name string
        version_installed string
        auto_update bool
        machine_id number
    }
    CONFIG_OPNSENSE {
        deployment_id varchar(36)
        url varchar
        api_key__bitwarden_secret_id varchar
        secret__bitwarden_secret_id varchar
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
    APPLICATION ||--|| CONFIG_TABLE: "Has config schema"
    DEPLOYMENT ||--|O CONFIG_NIXOS: "has config"
    APPLICATION ||--O{ DEPLOYMENT: "is deployed in"
    OPERATING_SYSTEM ||--O{ MACHINE: "Has Base OS"

    HYPERVISOR {
        id varchar(36)
        FQDN text
        proxmox_token_id text
        proxmox_secret__bitwarden_secret_id text
    }

    MACHINE {
        id number
        type machine_type "baremetal | virtual"
        operating_system_id varchar(36)
        FQDN varchar
        ssh_private_key__bitwarden_secret_id varchar
        ssh_private_key_password__bitwarden_secret_id varchar
        sudo_password__bitwarden_secret_id varchar
    }

    VIRTUAL_MACHINE_DETAILS {
        id number "proxmox vm id"
        hypervisor_id varchar(36) "when machine type is virtual"
        machine_id varchar(36)
    }



    MACHINE ||--|| VIRTUAL_MACHINE_DETAILS: "Is"

    VIRTUAL_MACHINE_DETAILS }O--|| HYPERVISOR: "On"
    DEPLOYMENT }O--|| MACHINE: "on"

    MIGRATION {
        id number
        performed boolean
    }
```

## Views

Deployment view showing machine details

```sql
SELECT machine_id from DEPLOYMENTS where id=$INPUT AS machine_id;
SELECT * from VIRTUAL_MACHINES WHERE machine_id=machine_id;
```
