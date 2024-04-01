```mermaid
---
title: WindAutomat Schema
---
erDiagram
    SERVICE ||--|{ SECRET : uses
    SERVICE ||--|{ CONFIG: uses
    SERVICE {
        string id
        string name
        string version_installed
        string version_available
        bool auto_update
        json module_config
    }
    SECRET {
        string bitwarden_id
    }
    CONFIG {
        string key
        string value
    }
    SERVICE ||--|| TYPE : is
    TYPE {
        string name
    }
```
