# Proxmox API integrations for snapshot/backup & rollback

## DB Requirements

| Table       | Column    | Type         |
| ----------- | --------- | ------------ |
| Deployments | PVE Host  | string (url) |
| Deployments | PVE VM ID | integer      |

> could create a table pve hosts and use FKs

--> periodically load VMs via API to check if new deployments without management exist

## API endpoints

### vzdump backup

https://pve.proxmox.com/pve-docs/api-viewer/index.html#/nodes/{node}/vzdump

### LXC Snapshot

```
POST {vmid}/snapshot
POST {vmid}/snapshot/{snapname}/rollback
DELETE {vmid}/snapshot/{snapname}
```

https://pve.proxmox.com/pve-docs/api-viewer/index.html#/nodes/{node}/lxc/{vmid}/snapshot/{snapname}/rollback

### QEMU VM Snapshot

https://pve.proxmox.com/pve-docs/api-viewer/index.html#/nodes/{node}/qemu/{vmid}/snapshot/{snapname}/rollback

## Proxmox Permissions

-   Create user windautomat@pve using the Proxmox VE Authentication server
-   Create API token
    > Disable privilege separation
-   Add user permissions
    -   VM Audit on /vms
