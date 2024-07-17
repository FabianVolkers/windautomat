# Reflection Essay Bullet Points

## Introduction

In the following I will reflect on the system I have built in the scope of my capstone project at CODE University of Applied Sciences. The project was built for WindReserve, wind energy company. Specifically for the IT department to reduce toil in their day to day operations, whilst improving the security and reliability of the internal services they provide. I will discuss the architecture decisions I have made, give a glimpse into the future of the project as well as challenges and learnings I have encountered along the way. Finally, a self assessment will show my personal estimation of how well the project turned out.

## Architecture

The main goal of this project is to reduce the maintenance overhead for Site Reliability Engineers at WindReserve. To align with this goal, many of the architecture decisions of the project were focused on keeping the amount of external dependencies to a minimum. All external systems integrated into the WindAutomat have already been in use at the company. A comprehensive overview of the architecture is available on the [architecture page](https://windreserve.github.io/windautomat/architecture/overview/) in the project's documentation.

### Bun JS Backend

The main backend is written in Typescript using the Bun JS runtime. Besides its significant performance improvement over NodeJS, I chose Bun because it combines developer friendly web development using TypeScript with good shell integration using the [Bun Shell API](https://bun.sh/docs/runtime/shell).

#### JSON RPC

The API used to interface with the WindAutomat uses the JSON RPC 2.0 Spec. This results in a less abstract interface compared to a typical REST API. While the API is currently mostly doing CRUD operations, which could be implemented as a REST API, there is more potential for the web frontend to call more specific methods, e.g. getting a tree view of all machines and deployments. With a typical REST API, this would have either been multiple API calls with a lot of frontend logic or a break from the REST standard requiring specific paths. What I prefer about RPC is that it's essentially a function call from the frontend allowing for greater flexibility without having to cram it into a REST structure.

On top of this, JSON RPC is protocol agnostic and allows the integration with other systems without requiring HTTP requests. The node module used for the JSON RPC implementation does also not require any external dependencies, which aligns nicely with the philosophy behind the project.

### PostgreSQL

Initially I chose postgres because I was in need of a relational database to store data about operating systems, applications, machines, deployments and their configuration. Later on as I was building out the task feature, I decided to use postgres pub/sub as my message queue. This removed the need for an additional external dependency, and allowed nice integration with the rest of the data structure.

#### Database

I realised I needed a database storing machine details very early on in the project. Existing CI tools such as Ansible rely on numerous configuration files specifying connection and deployment details for the machines it manages. This has always been the reason for me to stay away from Ansible specifically. While there is great value in infrastructure and configuration as code, it quickly becomes confusing with 10s of files for all deployments. Having all information stored in a database creates the possibility of making the information about pending and performed updates much more accessible.

Having said this, the data structure became much more complex than I had initially anticipated. The need to separate applications and operating systems also required to split machines and deployments. With the integration of the Proxmox hypervisor for backup and restore functionality (see [below](#proxmox)), more additions to the data structure were required. To top it all off, a task queue has also been implemented in the form of a table. A complete overview of the data structure is available on the [Database page](https://windreserve.github.io/windautomat/architecture/database/) of the project's documentation.

#### Message Queue

The statement in my exposé, "additionally, there might be a need for some sort of scheduler" became true. After some back and forth of how to implement the queue I decided to use PostgreSQL's Pub/Sub functionality to achieve this. The alternative would have been a message broker such as redis. Redis can be very beneficial in environments with large amounts of messages, as everything is stored in memory greatly reducing wear and tear on the physical drives of the server. In the case of the WindAutomat, the number of tasks is limited and will not exceed a maximum of three per machine and deployment per day. And this would be the worst case scenario with a new update available every night. Until the company reaches planet scale, there is no reason to worry about the amount of messages.

Simultaneously, storing the tasks in the database allows us to use the tasks table as a log of performed actions for the machines and deployments.

Another benefit is the persistence of data across restarts, as it isn't only stored in volatile storage. This ensures that tasks will not get lost and a potential data loss causing update is not started before a backup of the machine has been created.

### Task Pipeline

-   levels of automation
-   main part that made the software complex
    -   without it this could have been bash scripts triggered by cron jobs

### Integrations

Besides the core logic described above. A number of external services used at WindReserve have been integrated. These include bitwarden, matrix, proxmox, prometheus and grafana.

#### Proxmox

The most important integration is proxmox. This allows create full images of virtual machines before performing updates and enabling rollback in case of update failures.

#### Bitwarden

Another vital service is the Bitwarden Secret Manager.

#### Matrix

Matrix has been integrated for notifications about pending and failed updates. Initially, this was done using the matrix-bot-sdk, which provides many features unrelated to this project. After experiencing some build issues with the required rust library used for encryption, and a general disliking of the amount of dependencies required by the sdk, I switched to using a simple HTTP API request for sending the notifications to the matrix room.

#### Monitoring

Monitoring of metrics is done using our preferred monitoring stack of Prometheus and Grafana. Besides the fact that it is a widely spread monitoring solution, it also integrated nicely with our pre-existing stack.

### Security

Security was a very important aspect of the project. With the WindAutomat needing super user access to all the machines it manages, leaked credentials became a real concern. A comprehensive overview of all security considerations is available on the [Security page](https://windreserve.github.io/windautomat/architecture/security/) of the project's documentation.

#### Secret Manager

To avoid storing any secrets directly on the machine, the Bitwarden Secret Manager is integrated into the system. This delegates the secure storage to a dedicated system while simultaneously allowing easier management of deployment secrets. Integrating the secret manager into other systems creates a single source of truth for all the company's secrets.

Since the WindAutomat obviously needs an access token to retrieve secrets from the secret manager, I needed a secure way of storing this secret. The solution is simple yet effective. The access token is encrypted and written to a file. It needs to be manually decrypted upon startup of the server. This results in the decrypted key to only live in volatile memory, eliminating the possibility of leaked credentials through unauthorized file system access.

#### Passwordless sudo

Since the WindAutomat needs passwordless access to sudo commands, there is a risk of unauthorized elevation of privilege in case of leaked credentials. Therefore the commands enabled for passwordless sudo have been following the principle of least privilege, only allowing the commands the WindAutomat uses for performing updates.

## Next Steps

Towards the end of this project I had to remind myself regularly not to let feature creep get the better of me. I have many ideas for how to continue with the project.

### Web Frontend

One of the main additions that would increase usability and observability is a comprehensive web client. An SRE should be able to fully manage machines and deployments from the client. I have also experimented with a web shell to connect to running update processes and take control in case of required human intervention. This can currently be achieved by manually connecting to the tmux session on the host, but integrating this into a web client would greatly increase the convenience of this feature.

### More backups

Another idea I want to pursue is adding more comprehensive backup functionality to the system. While currently it can create machine images of VMs running on Proxmox, the architecture would permit application specific backups of configurations, databases and files. These would be sent to the Proxmox Backup Server already in use at the company.

We could even script clean install procedures for recreating an application from scratch. This is required by many applications for updates across major operating system versions.

### More Applications and Operating Systems

I think this one is pretty obvious. I want to implement the update logic for additional operating systems and applications. The task pipeline is already built to support this. The required implementation details for this can be found on the [OS and Application Modules](https://windreserve.github.io/windautomat/development/os-and-application-modules/) page of the project's documentation.

### Automatic machine enrollment

Another feature I've come up with is automatic machine enrollment. This one is a bit tricky because it requires execution on both the target machine and the windautomat itself. It should essentially automate the steps described in the [Bootstrap Machine](https://windreserve.github.io/windautomat/usage/administration/#bootstrap-machine) section of the project's documentation.

### Rotating secrets

A security focused feature I would really like integrate is rotating secrets. Using the Bitwarden Secret Manager as the single source of truth for deployment secrets is the first step towards this. This feature would require another method in the ServiceModule interface, implementing the key rotation logic for each application individually.

### Single Sign On

A last feature I believe would be beneficial, is integrating the company's single sign on based on LDAP. This would allow role based access control, separating access to commands (e.g restoreBackup can only be executed by administrators, whereas updates could be initiated by regular IT staff.). It could also be used to separate access to individual machines and deployments. Splitting up responsibilities within the team.

What would be very nice for auditability, would be using the login data to also authenticate in the ssh connection to the tmux sessions. Resulting in user accounts tied to real people instead of a `windautomat` service account.

## Learnings and Personal Impact

-   most advanced database i've ever built
-   80/20 rule the hard way --> 5 weeks ago I thought I was almost done

## Self Assessment

## Conclusion
