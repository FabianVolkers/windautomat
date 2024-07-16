# Architecture Overview

## Diagram

[![WindAutomat Architecture Diagram](../img/windautomat-architecture.jpg)](../img/windautomat-architecture.jpg)

## Description

```text
Describe architecture decisions
```

## Tasks

The somewhat complex logic of the task listener is skipped in the architecture diagram. Yet, they are the core of the WindAutomat software, taking care of the software updates. The following diagram visualises the logic flow from the CRON jobs to the execution of the commands on the target machines.

### Flowchart

[![WindAutomat Task Flowchart](../img/windautomat-task-flowchart.jpg)](../img/windautomat-task-flowchart.jpg)
