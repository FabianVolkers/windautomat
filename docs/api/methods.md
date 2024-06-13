# JSON-RPC Methods

All JSON-RPC methods are available at the following endpoint.

```
POST https://windautomat.windreserve.de/json-rpc
```

## Contents

- [application](#application)
  - [createApplication](#createApplication)
    - [DTO Schema](#dto-schema)
    - [Example](#example)
    - [Result](#result)
  - [deleteApplication](#deleteApplication)
    - [DTO Schema](#dto-schema-1)
    - [Example](#example-1)
    - [Result](#result-1)
  - [getApplication](#getApplication)
    - [DTO Schema](#dto-schema-2)
    - [Example](#example-2)
    - [Result](#result-2)
- [applications](#applications)
  - [getApplications](#getApplications)
    - [DTO Schema](#dto-schema-3)
    - [Example](#example-3)
    - [Result](#result-3)
- [application](#application)
  - [updateApplication](#updateApplication)
    - [DTO Schema](#dto-schema-4)
    - [Example](#example-4)
    - [Result](#result-4)
- [config](#config)
  - [getConfig](#getConfig)
    - [DTO Schema](#dto-schema-5)
    - [Example](#example-5)
    - [Result](#result-5)
  - [createConfig](#createConfig)
    - [DTO Schema](#dto-schema-6)
    - [Example](#example-6)
    - [Result](#result-6)
- [password](#password)
  - [updatePassword](#updatePassword)
    - [DTO Schema](#dto-schema-7)
    - [Example](#example-7)
    - [Result](#result-7)
- [operatingSystem](#operatingSystem)
  - [createOperatingSystem](#createOperatingSystem)
    - [DTO Schema](#dto-schema-8)
    - [Example](#example-8)
    - [Result](#result-8)
  - [deleteOperatingSystem](#deleteOperatingSystem)
    - [DTO Schema](#dto-schema-9)
    - [Example](#example-9)
    - [Result](#result-9)
  - [getOperatingSystem](#getOperatingSystem)
    - [DTO Schema](#dto-schema-10)
    - [Example](#example-10)
    - [Result](#result-10)
- [operatingSystems](#operatingSystems)
  - [getOperatingSystems](#getOperatingSystems)
    - [DTO Schema](#dto-schema-11)
    - [Example](#example-11)
    - [Result](#result-11)
- [operatingSystem](#operatingSystem)
  - [updateOperatingSystem](#updateOperatingSystem)
    - [DTO Schema](#dto-schema-12)
    - [Example](#example-12)
    - [Result](#result-12)
- [machines](#machines)
  - [getMachines](#getMachines)
    - [DTO Schema](#dto-schema-13)
    - [Example](#example-13)
    - [Result](#result-13)
- [deployment](#deployment)
  - [createDeployment](#createDeployment)
    - [DTO Schema](#dto-schema-14)
    - [Example](#example-14)
    - [Result](#result-14)
  - [deleteDeployment](#deleteDeployment)
    - [DTO Schema](#dto-schema-15)
    - [Example](#example-15)
    - [Result](#result-15)
  - [getDeployment](#getDeployment)
    - [DTO Schema](#dto-schema-16)
    - [Example](#example-16)
    - [Result](#result-16)
- [deployments](#deployments)
  - [getDeployments](#getDeployments)
    - [DTO Schema](#dto-schema-17)
    - [Example](#example-17)
    - [Result](#result-17)
- [deployment](#deployment)
  - [updateDeployment](#updateDeployment)
    - [DTO Schema](#dto-schema-18)
    - [Example](#example-18)
    - [Result](#result-18)
- [tasks](#tasks)
  - [getTasks](#getTasks)
    - [DTO Schema](#dto-schema-19)
    - [Example](#example-19)
    - [Result](#result-19)

## application

### createApplication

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

#### Results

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

### deleteApplication

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### getApplication

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## applications

### getApplications

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## application

### updateApplication

#### DTO Schema

```json
{
  "$ref": "#/definitions/applicationUpdateDTOSchema",
  "definitions": {
    "applicationUpdateDTOSchema": {
      "type": "object",
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "name": { "type": "string", "maxLength": 80 },
        "version_available": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "config_table": { "type": "string" },
        "includes_os_upgrade": { "type": "boolean", "default": false },
        "module_name": { "type": "string", "maxLength": 128 }
      },
      "required": ["id"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## config

### getConfig

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### createConfig

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## password

### updatePassword

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## operatingSystem

### createOperatingSystem

#### DTO Schema

```json
{
  "$ref": "#/definitions/operatingSystemCreateDTOSchema",
  "definitions": {
    "operatingSystemCreateDTOSchema": {
      "type": "object",
      "properties": {
        "name": { "type": "string", "maxLength": 36 },
        "version_available": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "module_name": { "type": "string", "maxLength": 128 }
      },
      "required": ["name", "version_available", "module_name"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### deleteOperatingSystem

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### getOperatingSystem

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## operatingSystems

### getOperatingSystems

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## operatingSystem

### updateOperatingSystem

#### DTO Schema

```json
{
  "$ref": "#/definitions/operatingSystemUpdateDTOSchema",
  "definitions": {
    "operatingSystemUpdateDTOSchema": {
      "type": "object",
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "name": { "type": "string", "maxLength": 36 },
        "version_available": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "module_name": { "type": "string", "maxLength": 128 }
      },
      "required": ["id"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## machines

### getMachines

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## deployment

### createDeployment

#### DTO Schema

```json
{
  "$ref": "#/definitions/deploymentCreateDTOSchema",
  "definitions": {
    "deploymentCreateDTOSchema": {
      "type": "object",
      "properties": {
        "application_id": { "type": "string", "format": "uuid" },
        "version_installed": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "auto_update": { "type": "boolean", "default": false },
        "machine_id": { "type": "string", "format": "uuid" },
        "application_update_available": { "type": "boolean", "default": false }
      },
      "required": ["application_id", "version_installed", "machine_id"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### deleteDeployment

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

### getDeployment

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## deployments

### getDeployments

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## deployment

### updateDeployment

#### DTO Schema

```json
{
  "$ref": "#/definitions/deploymentUpdateDTOSchema",
  "definitions": {
    "deploymentUpdateDTOSchema": {
      "type": "object",
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "application_id": { "type": "string", "format": "uuid" },
        "version_installed": {
          "type": "string",
          "pattern": "^v\\d+\\.\\d+\\.\\d+"
        },
        "auto_update": { "type": "boolean", "default": false },
        "machine_id": { "type": "string", "format": "uuid" },
        "application_update_available": { "type": "boolean", "default": false }
      },
      "required": ["id"],
      "additionalProperties": false
    }
  },
  "$schema": "http://json-schema.org/draft-07/schema#"
}
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```

## tasks

### getTasks

#### DTO Schema

```json
undefined
```

#### Example

```json
undefined
```

#### Results

```json
undefined
```
