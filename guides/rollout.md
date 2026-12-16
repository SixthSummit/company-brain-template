# Client launch and handoff

[Home](../README.md) · [Owner setup](setup.md) · [Access](access.md) · [Bot setup](assistant.md) · [Editor prompt](editor.md)

Track results in the client’s own workspace. Keep client information out of the public template.

## Before the call

- [ ] Bring the client’s GitHub admin, one expert, an editor, a different reviewer and a pilot reader. One person may cover several roles. Have each use their own sign-in.
- [ ] Agree on one audience, one common question and one invented question the brain cannot answer. Confirm every participant may see all files, issues, drafts and history.
- [ ] Check the approved AI workspace, GitHub connection, plan, review rules and access. Arrange temporary, named implementer access only if necessary. Set an end date.

## During the call

1. Have the client [make a private brain](setup.md) under their organization or [connect an existing one](https://sixthsummit.github.io/company-brain-template/#connect). Verify the company name, Private badge, backup owner and active GitHub access.
2. Write the first page. Use the [interview](interview.md) to capture one common question and one exception. Obtain the expert’s review. Confirm today’s answer on the default branch.
3. [Set up GitHub review](editor.md#before-the-first-edit) and [connect the Bot](assistant.md). Have the reader open [their invitation](team.md). Use individual accounts. Remove any duplicate uploads and policy memories before rollout.
4. Run the tests below with harmless information. Keep access limited until they pass. For read-only integrations the owner saves the checked edit in GitHub. Record that limitation. For a browser-only pilot skip the chat-specific checks.

## Prove it works

| Check | Passing result |
| --- | --- |
| Ownership | The company and backup owner control access without an implementer login. |
| Live read | A reader and editor ask the same question. Each gets the current page, review date and a link at the correct commit. |
| Unknown answer | An undocumented question gets a clear gap and referral to the owner. |
| Suggestion | A reader confirms the draft. A real issue appears in the correct private repo or the Bot says submission is unavailable. A reader cannot change files. |
| Proposed edit | A named editor asks Grok for one change. After confirmation only that page changes on a new branch. The live answer stays the same. For enforced review, GitHub blocks merging without approval. For manual review, confirm the client accepts that writers can bypass it. |
| Publish | A different person reviews and a human merges. Ask again in the original chat and from a second account. Both cite the new version without any file transfer. |
| No access | An unauthorized test account cannot open the private source. A disconnected Bot must not answer from memory. Test only with fictional data. |
| Departure | [Remove a test member](access.md#remove-access-and-prove-it). They lose access in both places. A remaining member still has access. |

If a test fails, [resolve it](help.md) before expanding. Record which tests passed, with date and reviewer, in the client’s workspace.

## Hand it over

- [ ] Client has the private repository and Bot links, names of editors and reviewer, access list and next review date. Demonstrate one correction from question to merge.
- [ ] Transfer administration and remove temporary access. [Run the exit checklist](access.md#remove-access-and-prove-it).
- [ ] For another audience, obtain approval and start from a [separate clean copy](access.md#when-two-groups-should-see-different-things). Keep it closed until tested.

## Message for the setup owner

```text
We’ll set up a shared company brain in your company’s private GitHub repository. Please bring your GitHub admin, someone who knows the answer to a common question and a teammate who can try it. We’ll test a correction together and check that the team sees the update. No passwords or customer files needed.

Open the setup guide at https://sixthsummit.github.io/company-brain-template/
```
