# General Usage

-   Creating machines and deployments
-   Taking over failed update processes

## Administration

In order to use any of the WindAutomat features on servers and deployed applications, they first need to be entered into the database.

The current recommended method is to use the respective API methods to create the machines and deployments in the database. The most important ones are `createMachine` and `createDeployment`. For a full overview of all API methods see [methods](./methods.md)

> Currently, there is some manual prep work required to enter operating systems and applications into the database (see [OSs and Apps](./os-and-apps.md)). In the future this step will no longer be required as enabling the modules should automatically create the required entries in the database.

### Machines

Machines can either be virtual or baremetal.

> With the current development state of the WindAutomat, it is strongly recommended to only use it on virtual machines of which of full image can be taken before any changes are made to the machine. While the system is working and can successfully perform updates. Too little time has passed to fully grasp the extent to which this can destroy a system. Proceed with caution.

Virtual machines require a hypervisor the have been created prior to the machine. This can be done using the `createHypervisor` API method.

#### Bootstrap Machine

Besides the database entries. There is also some preparation required on the machine itself. This too, shall be automated in the future but for now, these steps are necessary to allow the WindAutomat to access the machine.

1. Create the user windautomat on the machine (`adduser windautomat`)
2. Generate new SSH key pair (`ssh-keygen -t ed25519 -C "windautomat@windreserve.de"`)
3. ssh-copy-id public key to authorized keys or add generated public key to authorized_keys manually
4. disable SSH password auth for user windautomat

5. Store private key in bitwarden (project = hostname/application name)
    1. create project
    2. add private key secret
    3. give access to windautomat machine account
6. Add machine to DB (see above)
7. Configure passwordless sudo for windautomat user (only for required commands)

    1. apt udpate
    2. apt upgrade
    3.  - others

##### visudo entry

```txt
windautomat ALL=(ALL) NOPASSWD:/usr/bin/apt-get update, /usr/bin/apt-get upgrade -y, /usr/bin/apt-get --simulate upgrade
Defaults verifypw = any
```

### Deployments

Deployments always need a machine on which they are deployed.

## Performing Updates

The core concept of the WindAutomat is to automate the update process. This is however not always straightforward. Therefore, a number of different levels of automation are available.

### Auto Update

There is an option to disable automatic updates completely. This will stop the WindAutomat from automatically scheduling updates when avaialeble, but will still allow you to schedule updates manually and perform them through the windautomat. If the machine or application should only be monitored for new updates and not updated through the windautomat, you can simply never schedule the updates and perform them manually.

### Failed updates

When updates fail or get stuck because user input is required, WindAutomat will send a notification to the configured Matrix room. When user input is required, the notification will include a tmux session where the user can supply the required input.
