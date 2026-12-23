---
name: choose-names
metadata:
  status: experiment
description: Choose or check the name of a concept, component, interface, function or product term by deciding the concept first and then saying the name in full sentences about real events. Use when the user asks what to call something, whether a name is right or why it sounds off, wants a noun tried with its verbs, or when a design introduces a new term. Recommends one name and renames nothing until the user agrees.
---

# Choose names

The user gets one recommended name whose sentences are all natural and true, with the sentences that decided it. To settle the language of a whole domain, use [ddd](../ddd/SKILL.md).

## Steps

1. **Decide the concept.** Before any word, say in one sentence what the thing is, and in one what it is not. Name its nearest neighbors, and when it starts and stops existing. If you cannot, the concept is unclear: settle that first. Naming by feel is unreliable: in [one study](https://arxiv.org/abs/2103.07487), the median chance that two developers picked the same name was 6.9%.
2. **Collect candidates.** Take the words users already say, the established term in the field and the current name. Look up what each word already means in this product and to its users.
3. **List real events.** Cover the whole life of the thing: created, used, changed, failed, ended. Add the odd case that lacks something the others have.
4. **Say each event aloud.** Put each candidate and its verb in a full sentence with an actor, in every language the team or its users speak. This is [Modeling Out Loud](https://cs20001.blogspot.com/2009/10/modeling-out-loud.html). A code fragment such as `accounts.connect()` is not a sentence and can hide a wrong name.
5. **Judge each sentence twice.** Is it natural? Is it true? A smooth sentence can still be false.
6. **When a sentence fails, suspect the concept first.** One word may cover two things, or the thing may be a different one than you thought. Return to step 1 before trying a synonym.
7. **For a name in code, read it where it is used.** Write a real call and check that it is [clear at the point of use](https://www.swift.org/documentation/api-design-guidelines).

Done when every event has a natural, true sentence and no word stands for two things. If no candidate passes them all, say which sentence stays awkward and why you accept it.

## Example

An app lets people link outside services. Is the thing it stores an "account" or a "connection"?

| Event | "Account" | "Connection" |
|---|---|---|
| Link | The user connects an account. ✓ | The user creates a connection. ✓ |
| Sign-in expires | The account expired. ✗ false | The connection expired. ✓ |
| Unlink | The app deletes the account. ✗ false | The app deletes the connection. ✓ |
| Service without sign-in | The user connects an account. ✗ there is none | The user creates a connection. ✓ |

The account belongs to the outside service and outlives the link. The app stores a connection, which may sign in with an account. The first row alone would have passed both names.

## Report

Lead with the name and what it means in one sentence. Show only the sentences that separate the candidates. Then use all the related terms together in one sentence, to show that they fit.

Keep the recommendation when the user asks a question about it. Change it only for a sentence that fails or a new fact, and say which.
