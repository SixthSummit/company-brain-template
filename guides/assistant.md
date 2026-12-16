# Connect Grok to your company brain

[Setup guide](https://sixthsummit.github.io/company-brain-template/#connect) · [Team instructions](team.md) · [Propose an edit](editor.md)

**GitHub holds the answer. Grok reads it when someone asks.** The team uses one shared Bot. Each person opens a private conversation with it and signs in to GitHub once. An editor can ask that same Bot to propose a change. A person reviews and merges it in GitHub. There is nothing to re-upload.

**Want staff to use just a Bot link?** A company with a dedicated, restricted read-only connection can use the [one-link staff setup](staff-link.md). Editors keep using individual accounts for changes in the same repository.

## 1. Check access

1. Start with the [company’s private copy](setup.md) and one approved Staff page. Check the owner and **Private** badge. Anyone you invite must be allowed to see the entire repository, including drafts, issues and history. [Separate other audiences](access.md#when-two-groups-should-see-different-things).
2. [Invite staff to GitHub](access.md) with **Read**. Give **Write** only to named editors and reviewers. A reader can suggest a change via an issue without editing files. Check **Settings → General → Features → Issues** if you want a suggestion inbox.
3. For edits from chat, [choose how to review changes](editor.md#before-the-first-edit). Use **GitHub requires approval** where possible. **Manual review** works when the company trusts every writer with direct editing rights. Leave the confirmation blank for **Suggestions only**. All options read the same live answers.

## 2. Connect once

- In Grok Bot, choose **Connect apps → GitHub**. Sign in with your own work account, follow the organization’s approval steps and check it is connected. Where offered, choose **Only select repositories** and this private brain. Check the permissions your organization permits. Start with read access to contents. Allow issue creation only if needed. Editors also need permission to create branches, write contents and open pull requests.
- On a supported team plan, choose **+ → Create a Bot**. Name it **Company Brain**. In the [connection guide](https://sixthsummit.github.io/company-brain-template/#connect), enter the private repository link, choose the editing option and copy the instructions into the Bot’s job. Or use the [plain text instructions](../docs/prompts.md). These are instructions for finding answers. Leave company pages in GitHub.
- Use **individual accounts** for GitHub. If a shared connector is shown under **Setup → Shared connectors**, choose **Use individual accounts**. Never share an owner’s login, write credentials or a general-purpose workspace account. Keep work in private chats. Group channels can use different credentials. Check the signed-in identity with a regular user before rollout.
- Set **Share → People you invite**. If you need to publish before restricting access, use an empty Bot with no company data or connections first. Publish the configured Bot only with the intended access. Add one teammate as a **Collaborator** and use **Copy link**. Share the link to the same Bot. Keep **Manager** for people responsible for setup and backup.

**Already using uploaded files?** Test the connection first in private. Retire old attachments, duplicate saved answers and stale instructions. In **Review learnings**, keep company policy out of shared memory. Replace the previous file-based instructions wherever installed, including older copies of [AGENTS.md](../AGENTS.md). Keep the original private repository and its history. If an old version still surfaces, restrict access until the [test below](#4-test-a-change) passes.

## 3. Invite a teammate

```text
Accept your GitHub invitation with your work account. Open [private Bot link] and choose Add. In your own chat, connect your GitHub account when prompted. Ask “How do I suggest a change?” Tell me the answer, page title and review date. If something seems off, say what should change and ask for a suggestion.
```

A shared Bot needs a supported plan and another team member. With Claude, ChatGPT, Codex or another approved tool, use the same [instructions](../docs/prompts.md) if it can fetch the current private branch with the user's permissions. For a local editor, fetch the remote before reading. If the tool only searches a delayed index or cannot verify the version, use the [private GitHub page](team.md). A link alone does not grant access.

## 4. Test a change

1. Ask two people to find the same answer. Compare the page, review date and commit in the source link with the default branch in GitHub. Try an undocumented question. Expect a gap, never a guess.
2. Pick one harmless, true clarification. A reader asks for a correction. Confirm a real issue link or a clearly unsent draft. Check the reader has **Read** access only.
3. Have an [editor propose the change](editor.md). Before merging, repeat the question. The answer should still come from the default branch. Have the reviewer approve and a human merge. With suggestions only, have the owner save the checked change once in GitHub.
4. Ask again in the same conversation and from a second account in a fresh one. Check the new wording and commit link. If the answer is stale or the connection fails, [troubleshoot](help.md) before inviting anyone else.

[Connect apps in Grok](https://docs.grok.com/grok-bot/computer-and-apps) · [Team Bot setup](https://docs.grok.com/grok-bot/create-a-team-bot) · [Accounts and memory](https://docs.grok.com/grok-bot/team-bots) · [Grok permissions](https://docs.grok.com/grok-bot/security)
