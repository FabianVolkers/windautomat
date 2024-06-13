# JSON-RPC Methods <!-- omit in toc -->

All JSON-RPC methods are available at the following endpoint.

```
POST https://windautomat.windreserve.de/json-rpc
```

## Contents <!-- omit in toc -->

- [applications](#applications)
  - [createApplication](#createapplication)
    - [DTO Schema](#dto-schema)
    - [Example](#example)
    - [Result](#result)
  - [getApplication](#getapplication)
  - [getApplications](#getapplications)
  - [updateApplication](#updateapplication)
  - [deleteApplication](#deleteapplication)

## applications

### createApplication

Create a new application.

<details>

#### DTO Schema

```json
{
  "$ref": "#/definitions/applicationCreateDTOSchema",
  "definitions": {
    "applicationCreateDTOSchema": {
      "type": "object",
      "properties": {
        "name": { "type": "string", "maxLength": 80 },
        "version_available": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "config_table": { "type": "string" },
        "includes_os_upgrade": { "type": "boolean", "default": false },
        "module_name": { "type": "string", "maxLength": 128 }
      },
      "required": ["name", "version_available", "config_table", "module_name"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
{
  "jsonrpc": "2.0",
  "method": "createApplication",
  "params": {
    "name": "tactical-rmm",
    "version_available": "v0.18.3",
    "config_table": "config_tactical_rmm",
    "module_name": "tacticalRmm"
  },
  "id": 17
}
```

#### Result

```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "result": [
    {
      "id": "198be6e8-8dd3-4b15-b755-8f7aff1cef3e",
      "name": "tactical-rmm",
      "version_available": "v0.18.3",
      "config_table": "config_tactical_rmm",
      "includes_os_upgrade": false,
      "module_name": "tacticalRmm"
    }
  ]
}
```

</details>

### getApplication

### getApplications

### updateApplication

### deleteApplication
