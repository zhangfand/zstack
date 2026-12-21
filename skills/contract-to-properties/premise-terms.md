# Premise terms

A premise named by an established term carries its whole meaning in two or three words. Use the term, add the owner, and write a sentence only for an exception. Prefer these terms. Use another established term when none fits, and coin one only as a last resort.

| Owner | Term | Means |
|---|---|---|
| Network, platform | Asynchronous | Any request may be delayed without bound or get no answer. |
| Network, platform | Eventually available | Retried requests eventually get through (the fairness a liveness promise needs). |
| Network, platform | At-least-once effect | A request with no answer may still have taken effect. |
| Storage | Atomic write | A write lands whole or not at all. |
| Storage | Durable | An acknowledged write survives a crash. |
| Storage | Read-latest | A read returns the last acknowledged write, also after restart. |
| Storage | Single writer | Only one process writes this data. |
| Storage | Eventually writable | Failed writes eventually succeed on retry. |
| Process | Crash-recovery | The process may stop at any point and restarts from storage alone. |
| Plug-in operation | Terminating | It ends within a time limit, with one of a fixed set of results. |
| Plug-in operation | Idempotent | Running it twice has the same effect as once. |
| Plug-in operation | Complete on return | Its effects, such as a last save, have landed when it returns. |
| Plug-in operation | Faithful errors | A permanent refusal and a transient failure are reported as different results. |
| Plug-in operation | Scoped | Its effect is limited to the one resource it was called for. |
| Platform | Accepts what it issued | A credential the platform just issued is valid. |
| Platform | Old credential survives | A newer credential the component never received does not revoke the old one. |
| Platform | Truthful expiry | A stated expiry time is not later than the real one. |
| Clock | Timers fire | A scheduled timer eventually fires. |
