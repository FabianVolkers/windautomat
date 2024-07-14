# General Usage

## Performing Updates

The core concept of the WindAutomat is to automate the update process. This is however not always straightforward. Therefore, a number of different levels of automation are available.

### Auto Update

There is an option to disable automatic updates completely. This will stop the WindAutomat from automatically scheduling updates when avaialeble, but will still allow you to schedule updates manually and perform them through the windautomat. If the machine or application should only be monitored for new updates and not updated through the windautomat, you can simply never schedule the updates and perform them manually.

### Failed updates

When updates fail or get stuck because user input is required, WindAutomat will send a notification to the configured Matrix room. When user input is required, the notification will include a tmux session where the user can supply the required input.
