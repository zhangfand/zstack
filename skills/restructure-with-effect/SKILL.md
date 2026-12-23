---
name: restructure-with-effect
metadata:
  status: experiment
description: Redesign TypeScript code around Effect's structures instead of translating it line by line. Use when moving Promise, callback, timer or event-emitter code to Effect, when writing a long-lived connection, worker, poller or cache with Effect, or when reviewing Effect code that still reads like the async code it replaced. The goal is code that is harder to break, not shorter code. Keeps behavior the same.
---

# Restructure with Effect

End state: every resource and background task has one owner that ends it, the hand-written coordination that Effect replaces is gone, and callers see the same behavior. The measure is which failures can no longer happen, not how many lines are left.

A function-by-function translation keeps the old flags, timers and cleanup and adds Effect's syntax on top. Decide what lives and ends together first. Write code second.

## Before writing

Fill in this table for the old code, and show it with the finished work:

| Thing | Starts when | Ends when, and who ends it | In the new code |
|---|---|---|---|
| Each socket, listener, timer, lock and background task | | | Scope, fiber or structure that owns it |
| Each `let`, flag, counter and stored timer or promise | | | Gone, or the reason it stays |

Things that end together belong in one Effect. Stopping it is then one interrupt, not a list of cleanups.

Code that makes one request and returns its answer has no lifetime to restructure. Give it typed errors, a timeout if it had one, and a request that an interrupt aborts, and stop there.

## What replaces what

| Old code | Structure |
|---|---|
| `start` fills nullable variables and `stop` clears them | One scoped Effect for the whole life, with `Effect.acquireRelease` for each resource |
| `setInterval`, or a `stopped` flag checked in a loop | A loop in a fiber forked with `Effect.forkScoped` |
| A `busy` flag that stops a job from overlapping itself | One fiber that runs the job, woken by a `Queue` ([example](#one-loop-woken-by-time-or-by-a-signal)) |
| Delay arithmetic around a retry | `Schedule` ([example](#reconnect-with-a-backoff-that-resets)) |
| Callbacks that change state or start tasks | `Stream.callback`, or a `Queue` the callback offers to, read in one place |
| A promise stored so that others can wait for it | `Deferred` for one result, `Latch` for a gate that reopens |
| A map of running tasks by key | `FiberMap`, or `FiberHandle` when there is one |
| A map of results or requests in flight | `Cache`, or `Effect.cachedWithTTL` for one value |
| A promise chain used as a lock | `Semaphore` |
| A value plus a list of listeners | `SubscriptionRef` |
| `Date.now()` and fake timers in tests | `Clock` and `TestClock` |

Use a structure where it makes a wrong state or a leak impossible, even when it takes more lines. Keep a plain variable that one fiber writes.

Effect's names change between major versions. Look each one up in the installed package: `AGENTS.md` and `ai-docs/` in `node_modules/effect` when present, otherwise its type declarations.

### One loop, woken by time or by a signal

```ts
const wake = yield* Queue.sliding<void>(1)
yield* Queue.offer(wake, undefined).pipe(
  Effect.schedule(Schedule.fixed("10 minutes")),
  Effect.forkScoped
)
yield* refresh.pipe(Effect.andThen(Queue.take(wake)), Effect.forever, Effect.forkScoped)
// From a plain callback: Queue.offerUnsafe(wake, undefined)
```

This keeps the fixed interval of `setInterval`. A signal that arrives during `refresh` causes one more run. If the old code ignored it, run `Queue.clear(wake)` before the take.

### Behind a plain `start` and `stop`

When the interface must stay synchronous, `start` keeps the fiber from `Effect.runFork` and `stop` interrupts it. That fiber is the only handle left.

`runFork` runs at once up to the first async step. `fiber.interruptUnsafe()` runs synchronous cleanup before it returns. If the cleanup is async, return `Effect.runPromise(Fiber.interrupt(fiber))` from `stop` so that callers can wait.

A failure to acquire no longer throws out of `start`. Observe the fiber's exit, or the failure is silent.

### Reconnect with a backoff that resets

`session` succeeds when a connection that had opened drops, and fails when it never opened. `Effect.retry` then handles only failed attempts, and each pass of `Effect.forever` starts the backoff again.

```ts
const backoff = Schedule.min([Schedule.exponential("1 second"), Schedule.spaced("60 seconds")])
session.pipe(Effect.retry(backoff), Effect.andThen(Effect.sleep("1 second")), Effect.forever)
```

An error that must end the connection, such as a revoked login, needs `while` or `Schedule.while` to stop the retry.

## Calls to the outside

Wrap each library or remote service once, in one function that every call goes through. That function does four things:

1. It passes the `signal` from `Effect.tryPromise` to the library, so an interrupt ends the request. If the library takes no signal, say in a comment what keeps running.
2. It sets a time limit. A promise with no limit can hold a queue, a lock or a `stop` forever.
3. It turns what the library throws into a typed error that keeps the `cause`.
4. It checks the parts of the answer that the code uses, when a wrong shape would do harm later.

With a retry, put one `Effect.timeout` inside it for each attempt and one outside it for the total. A write that timed out may have succeeded, so retry it only with an idempotency key.

If the old code had no limit, do not add one silently. Report the call and propose the limit.

Make the wrapper a `Context.Service` when tests or callers swap the implementation. Otherwise a function is enough. These rules follow [Effect Solutions](https://github.com/kitlangton/effect-solutions), which was written against a beta of Effect 4, so check its names too.

## Traps

- **An unexpected throw ends the loop.** A `throw` inside `Effect.gen` is a defect. `Effect.catch` does not see it, though the old `try/catch` did. Wrap code that can throw in `Effect.try` or `Effect.tryPromise`. Around each pass of a background loop, also log and continue with `Effect.catchCause`. An interrupt of the loop still ends it.
- **A task that stops its own owner is cut off.** When a fiber calls a callback that closes its scope, the fiber ends at its next async step. Report such a failure as the fiber's result, and let whoever started the fiber call the callback. If the fiber owns something that must keep answering until the owner stops it, such as a message reader, make the call inside and do nothing important after it.
- **`Effect.succeed(f())` runs `f` once, now.** Use `Effect.sync` or `Effect.suspend`, in test fakes too. Otherwise a retry repeats the first answer.
- **Work that must finish is not a child.** A save that a stop must not cut short belongs outside the scope, or in `Effect.uninterruptible`. Say which in the table.
- **A stop can land between two writes.** The old code always finished both. Make the whole step `Effect.uninterruptible`, and only its slow outside call `Effect.interruptible`.
- **A release that hangs hides the failure.** The scope waits for its releases before the failure leaves it. When a release can wait on a stuck task, report the failure without waiting for it.
- **Error types follow the callers.** Make a type for each case a caller handles differently. `unknown` in the error channel and one class per failing call both hide that.
- **A migration adds no behavior.** A new queue, retry, limit or timeout that the old code lacked needs the user's agreement first. Some differences come from Effect itself: its `HttpClient` sends trace headers to every host, and its timers keep a Node process alive where the old code called `unref`.
- **Promises meet Effect in one place.** `Effect.runPromise` and `runFork` belong where outside code calls in. In the middle of the code they start fibers that no scope owns.

## Before you finish

1. Fill in the last column of the table from the finished code. Explain each nullable variable, flag, timer and `run*` call that remains, or remove it.
2. Test that a stop at each wait leaves nothing running, that a throw inside a loop does not end it, and that timing matches the old code.
3. Report the failures the new structure rules out, such as a leaked listener, an overlapping run or a loop that dies silently, and the test that shows each one. Name the failures that remain possible.
