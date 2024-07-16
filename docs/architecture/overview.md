# Architecture Overview

## Diagram

[![WindAutomat Architecture Diagram](../img/windautomat-architecture.jpg)](../img/windautomat-architecture.jpg)

## Description

```text
Describe architecture decisions
```

### Bun JS

The main WindAutomat software is written in typescript using the Bun JS runtime.

#### JSON RPC API

#### Task Handler

#### JSX Frontend

### PostgreSQL

The schema can be found at the [Database page](./database.md)

#### Database

#### Message queue

### Bitwarden

### Proxmox

### Matrix

### Metrics

#### Prometheus

#### Grafana

## Tasks

The somewhat complex logic of the task listener is skipped in the architecture diagram. Yet, they are the core of the WindAutomat software, taking care of the software updates. The following diagram visualises the logic flow from the CRON jobs to the execution of the commands on the target machines.

### Flowchart

[![WindAutomat Task Flowchart](../img/windautomat-task-flowchart.jpg)](../img/windautomat-task-flowchart.jpg)
