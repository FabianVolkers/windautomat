# OS and Application Modules

To support further operating systems and applications, the [ServiceModule](https://github.com/WindReserve/windautomat/blob/main/src/modules/types.ts) interface needs to be implemented. The interface consists of four methods, checkForUpdate, performUpdate, createBackup and restoreBackup.

## Operating Systems

Operating systems should omit additional configurations and rely on ssh connections and shell commands to check for and perform updates.

## Applications

Additionally, if the application requires additional configuration variables and secrets to perform the backups and updates, a config table needs to be created in the database.

Finally, the application needs to be added to [enabledApplications](https://github.com/WindReserve/windautomat/blob/main/src/modules/applications/index.ts).
