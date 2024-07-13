# General Usage

-   Creating machines and deployments
-   Taking over failed update processes

## Administration

In order to use any of the WindAutomat features on servers and deployed applications, they first need to be entered into the database.

The current recommended method is to use the respective API methods to create the machines and deployments in the database. The most important ones are `createMachine` and `createDeployment`. For a full overview of all API methods see [methods](../methods)

> Currently, there is some manual prep work required to enter operating systems and applications into the database (see [OSs and Apps](../os-and-apps)). In the future this step will no longer be required as enabling the modules should automatically create the required entries in the database.

### Machines

### Deployments

Deployments always need a machine on which they are deployed.

## Performing Updates

The core concept of the WindAutomat is to automate the update process. This is however not always straightforward. Therefore, a number of different levels of automation are available.

### Auto Update

There is an option to disable automatic updates completely. This will stop the WindAutomat from automatically scheduling updates when avaialeble, but will still allow you to schedule updates manually and perform them through the windautomat. If the machine or application should only be monitored for new updates and not updated through the windautomat, you can simply never schedule the updates and perform them manually.

### Failed updates

When updates fail or get stuck because user input is required, WindAutomat will send a notification to the configured Matrix room. When user input is required, the notification will include a tmux session where the user can supply the required input.
