<!-- ```text
 __        ___           _    _         _                        _
 \ \      / (_)_ __   __| |  / \  _   _| |_ ___  _ __ ___   __ _| |_
  \ \ /\ / /| | '_ \ / _` | / _ \| | | | __/ _ \| '_ ` _ \ / _` | __|
   \ V  V / | | | | | (_| |/ ___ \ |_| | || (_) | | | | | | (_| | |_
    \_/\_/  |_|_| |_|\__,_/_/   \_\__,_|\__\___/|_| |_| |_|\__,_|\__|
``` -->

# WindAutomat

WindAutomat is a Site Reliability Engineering tool aimed at reducing toil within the IT department of WindReserve. It is built to perform server housekeeping tasks such as looking for and performing udpates. The software integrates with existing systems at WindReserve, namely Proxmox, for creating and restoring virtual machine backups, Matrix, for sending notifications about pending updates and failed tasks, and Grafana, used to monitor the system according to the four golden signals as defined by SRE at Google.

![server-room-housekeeper](./img/server-room-housekeeper-small.png)
