# JSON-RPC Methods

All JSON-RPC methods are available at the following endpoint.

```
POST https://windautomat.windreserve.de/json-rpc
```

## Contents

-   [application](#application)
    -   [createApplication](#createApplication)
    -   [deleteApplication](#deleteApplication)
    -   [getApplication](#getApplication)
-   [applications](#applications)
    -   [getApplications](#getApplications)
-   [application](#application)
    -   [updateApplication](#updateApplication)
-   [config](#config)
    -   [getConfig](#getConfig)
    -   [createConfig](#createConfig)
-   [password](#password)
    -   [updatePassword](#updatePassword)
-   [operatingSystem](#operatingSystem)
    -   [createOperatingSystem](#createOperatingSystem)
    -   [deleteOperatingSystem](#deleteOperatingSystem)
    -   [getOperatingSystem](#getOperatingSystem)
-   [operatingSystems](#operatingSystems)
    -   [getOperatingSystems](#getOperatingSystems)
-   [operatingSystem](#operatingSystem)
    -   [updateOperatingSystem](#updateOperatingSystem)
-   [machines](#machines)
    -   [getMachines](#getMachines)
-   [deployment](#deployment)
    -   [createDeployment](#createDeployment)
    -   [deleteDeployment](#deleteDeployment)
    -   [getDeployment](#getDeployment)
-   [deployments](#deployments)
    -   [getDeployments](#getDeployments)
-   [deployment](#deployment)
    -   [updateDeployment](#updateDeployment)
-   [tasks](#tasks)
    -   [getTasks](#getTasks)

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
                "application_update_available": {
                    "type": "boolean",
                    "default": false
                }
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
                "application_update_available": {
                    "type": "boolean",
                    "default": false
                }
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
