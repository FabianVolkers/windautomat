# General Usage

-   Creating machines and deployments
-   Taking over failed update processes

## Administering Machines and Deployments

In order to use any of the WindAutomat features on servers and deployed applications, they first need to be entered into the database.

The current recommended method is to use the respective API methods to create the machines in the database. The most important ones are `createMachine` and `createDeployment`. For a full overview of all API methods see [methods](./methods)

### Machines

### Deployments

## Performing Updates

The core concept of the WindAutomat is to automate the update process. This is however not always straightforward. Therefore, a number of different levels of automation are available.

### Auto Update

There is an option to disable automatic updates completely. This will stop the WindAutomat from automatically scheduling updates when avaialeble, but will still allow you to schedule updates manually and perform them through the windautomat. If the machine or application should only be monitored for new updates and not updated through the windautomat, you can simply never schedule the updates and perform them manually.
