# Security

Credentials shipped to machines outside our control can leak from any installation.

## Credentials

**Keep long-lived credentials for our accounts exclusively on services we operate.** For each use, the service authorizes the caller and issues a short-lived, narrowly scoped credential. This applies to self-hosted servers, desktop and mobile apps, and CLIs. Users may hold keys for their own accounts.
