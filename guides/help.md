# Something isn’t working

[Home](../README.md) · [Setup](setup.md) · [Team access](access.md)

| What happened | What to try |
| --- | --- |
| I see the public template again | Open the bookmarked **company / private copy**. New copies initially have the same README. Look at the owner and Private badge first. |
| I don’t see Use this template | Sign in and [open the copy form](https://github.com/new?template_owner=SixthSummit&template_name=company-brain-template&name=company-brain&visibility=private). Confirm the template and Private selection before creating. |
| Our organization isn’t in the Owner list | Ask a company organization owner to create the private copy or grant permission. Don’t put company information in a personal fallback. |
| I created the copy under the wrong owner or visibility | Stop before adding anything. Create the correct blank private copy. If information was exposed, immediately involve the company administrator. Deleting a file cannot erase its history. |
| My teammate gets 404 or “not found” | Confirm the exact invited username, correct work account and invitation acceptance. Check organization sign-in, pending or expired invitations, team membership and effective role. Resend the private link. Keep it private. |
| No pencil or Settings tab | Readers can view. Editors can propose edits. A repository administrator handles invitations and settings. Ask the owner for the right action. |
| The chat option isn’t available | Check the workspace, plan, administrator settings and invitation list. Use the private browser route only for people permitted to see the full repository. |
| Grok can’t see the private brain | Check **Connect apps → GitHub**, the work identity, app approval and repository selection. Check the case and name in the [Bot instructions](../docs/prompts.md). Verify access directly in GitHub. Do not make the repo public. |
| Grok gives an old or unsupported answer | Pause sharing. Compare its source link and commit with GitHub’s default branch. Check page dates and permissions. Remove old uploads and conflicting memories. [Test again](assistant.md#4-test-a-change). If the connector can’t read the latest version, open the live page directly. |
| I suggested a change but see no issue | A draft in chat hasn’t been submitted. Search private **Issues** before retrying. Check Issues is enabled, the correct individual account is connected and the app can create issues. Use **New issue** or the approved contact route. |
| Grok can read but can’t open a pull request | Check individual Write access, app permissions, [review settings](editor.md#before-the-first-edit) and the editing option copied into the Bot. Check for a partial branch or existing request first. If the connector lacks a tool, have the owner use GitHub. Never share an admin login. |
| A reviewer approved it but staff see the old answer | Verify it was **merged** into the default branch with valid approval and dates. Approval and merge are separate. Compare the commit in the next answer. |
| A removed teammate still has access | Check direct and inherited roles, organization defaults, shared links, active sessions, app access, other assistants and channels. Run the [removal test](access.md#remove-access-and-prove-it) again. |
| We need the newest template | Existing copies are independent. Compare guidance in the blank public project, then review individual changes inside your private copy. Never submit your company files to the template. |
