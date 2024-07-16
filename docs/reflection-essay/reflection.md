# Reflection Essay Bullet Points

## Introduction

In the following I will reflect on the system I have built in the scope of my capstone project at CODE University of Applied Sciences. I will discuss the architecture decisions I have made, a glimpse into the future of the project as well as challenges and learnings I have encountered along the way. Finally, a self assessment will show my personal estimation of how good the project turned out.

## Architecture

-   keep dependencies to a minimum

### Task Pipeline

-   levels of automation
-

### Security

-   very important aspect as the software needs access to all the keys to the kingdom
-   simple yet effective solution for encryption at rest
-   bitwarden secrets manager allows integration of other tools using the secrets
-   principle of least privilege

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
