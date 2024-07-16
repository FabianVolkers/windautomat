# Reflection Essay Bullet Points

## Introduction

In the following I will reflect on the system I have built in the scope of my capstone project at CODE University of Applied Sciences. I will discuss the architecture decisions I have made, a glimpse into the future of the project as well as challenges and learnings I have encountered along the way. Finally, a self assessment will show my personal estimation of how good the project turned out.

## Architecture

The main goal of this project is to reduce the maintenance overhead for Site Reliability Engineers at WindReserve. To align with this goal, many of the architecture decisions of the project were focused on keeping the amount of external dependencies to a minimum. All external systems integrated into the WindAutomat have already been in use at the company. A comprehensive overview of the architecture is available on the [architecture page](https://windreserve.github.io/windautomat/architecture/overview/) in the project's documentation

### Bun JS Backend

The main backend is written in Typescript using the Bun JS runtime. Besides its significant performance improvement over NodeJS, I chose Bun because it combines developer friendly web development using TypeScript with good shell integration using the [Bun Shell API](https://bun.sh/docs/runtime/shell).

#### JSON RPC

The API used to interface with the WindAutomat uses the JSON RPC 2.0 Spec. This results in a less abstract interface compared to a typical REST API. While the API is currently mostly doing CRUD operations, which could be implemented as a REST API, there is more potential for the Web Frontend to call more specific methods, e.g. getting a tree view of all machines and deployments. With a typical REST API, this would have either been multiple API calls with a lot of frontend logic or a break from the REST standard requiring specific paths. What I prefer about RPC is that it's essentially a function call from the frontend allowing for greater flexibility without having to cram it into a REST structure.

On top of this, JSON RPC is protocal agnostic and allows the integration with other systems without requiring HTTP requests. The node module used for the JSON RPC implementation does also not require any external dependencies, which aligns nicely with the philosophy behind the project.

### PostgreSQL

Initially I chose postgres because I was in need of a relational database to store data about operating systems, applications, machines, deployments and their configuration. Later on I was building out the task feature I decided to use postgres pub/sub as my message queue. This removed the need for an additional external dependency, as well as allowed nice integration with the rest of the data structure.

#### Database

I realised I needed a database storing machine details very early on in the project. Existing CI tools such as Ansible rely on numerous configuration files specifying connection and deployment details for the machines it manages. This has always been the reason for me to stay away from Ansible specifically. While there is great value in infrastructure and configuration as code, it quickly becomes confusing with 10s of files for all deployments. Having all information stored in a database creates the possibilty of making the information about pending and performed updates much more accessible.

Having said this, the data structure became much more complex than I had initially anticipated. The need to separate applications and operating systems also required to split machines and deployments. With the integration of the Proxmox hypervisor for backup and restore functionality (see [below](#proxmox)), more additions to the data structure were required. To top it all of, a task queue has also been implemented in form of a table. A complete overview of the data structure is available on the [Database page](https://windreserve.github.io/windautomat/architecture/database/) of the project's documentation.

#### Message Queue

The statement in my exposé, "additionally, there might be a need for some sort of scheduler" became true. After some back and forth of how to implement the queue I decided to use PostgreSQL's Pub/Sub functionality to achieve this. The alternative would have been a message broker such as redis. Redis can be very beneficial in environments with large amounts of messages, as everything is stored in memory greatly reducing wear and tear on the physical drives of the server. In the case of the WindAutomat, the number of tasks is limited and will not exceed a maximum of three per machine and deployment per day. And this would be the worst case scenario with a new update available every night. Until the company reaches planet scale, there is no reason to worry about the amount of messages.

Simultaneously, storing the tasks in the database allows us to use the tasks table as a log of performed actions for the machines and deployments.

Another benefit is the persistance of data across restarts, as it isn't only store in volatile storage. This ensures that tasks will not get lost and a potential data loss causing update is not started before a backup of the machine has been created.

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

To avoid storing any secrets directly on the machine the Bitwarden Secret Manager is integrated into the system. This delegates the secure storage to a dedicated system while simultaneously allowing easier management of deplopyment secrets. Integrating the secret manager into other systems creates a single source of truth for all the companies secrets.

Since the WindAutomat obviously needs an access token to retrieve secrets from the secret manager, I needed a secure way of storing this secret. The solution is simple yet effective. The access token is encrypted and written to a file. It needs to be manually decrypted upon startup of the server. This results in the decrypted key to only live in volatile memory, eliminating the possibilty of leaked credentials through unauthorized file system access.

#### Passwordless sudo

Since the WindAutomat needs passwordless access to sudo commands, there is a risk of unauthorized elevation of privilege in case of leaked credentials. Therefore the commands enabled for passwordless sudo have been following the principle of least privilege, only allowing the commands the windautomat uses for performing updates.

## Next Steps

-   web frontend
    -   manage machines and deployments
    -   web shell for monitoring and intervening in updates
-   turn it into a backup tool
    -   application backups e.g. config, db, files to proxmox backup server
-   More applications and operating systems
-   Automatic enrollment and bootstrapping of new machines
-   Rotating secrets
-   Integrate with company domain LDAP
    -   Log in to servers via web shell as logged in user
    -   Role based access control

## Learnings and Personal Impact

-   most advanced database i've ever built
-   80/20 rule the hard way --> 5 weeks ago I thought I was almost done

## Self Assessment

## Conclusion
