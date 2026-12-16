# Update the playbook by talking to an assistant

[Home](../README.md) · [Interview for a new page](interview.md) · [Approve a change](review.md)

Use this when an owner says “We changed how we do that.” The owner can talk through the change. A designated editor handles the GitHub step. Keep the shared question desk read-only.

## Easiest route, no connection needed

Open a private conversation in your company-approved AI workspace. Paste just the current page if you’re allowed to share it there. Say what changed using a made-up example. Use voice input if available.

```text
Help me propose one correction to the company playbook. Ask me which page changed and what we do now, one question at a time. Ask who confirmed the change, the intended audience, what still needs checking and when it should take effect. Avoid customer details.

Compare my answer with the current page. Show the old and proposed wording side by side, flag anything that conflicts, and give me the revised page in Markdown with status Draft. Preserve unaffected steps. Leave the new approval and review dates pending. If you cannot see the original, ask for the permitted text. Don't invent it.

Give me a one-sentence question a teammate can ask to test the new answer. Leave the original untouched. Don't publish, message anyone or update shared memory.
```

Send the draft to the designated editor through your private review channel. They [review and save it](review.md), [refresh the question desk](assistant.md#4-keep-it-current) and check the test question from a fresh conversation. The original remains in effect unless the owner withdraws it.

## Optional connection for a regular editor

Use this only with a company-approved account and a private editor assistant. The aim is to save the editor from copying a page into chat each time. The team question desk stays separate.

1. In a private Grok Bot, choose **Connect apps**, search for **GitHub** and follow the provider’s sign-in if available. For another approved tool use its GitHub integration. If unavailable, use the paste route above.
2. Review the organization, app permissions and effective access. If offered, choose **Only select repositories** and pick this one private copy. Start with read-only access. If the integration would expose other private repositories or requires unnecessary permissions, stop and use the paste route.
3. Run the check below. Compare the answer with the real private page. If it sees the public template, an old copy or the wrong company, disconnect it and check the account with the administrator.

```text
Read only [company organization]/[private repository] on its current default branch. Tell me the repository owner, the title and review date of playbook/start-here.md, and the role that receives corrections. If you can't open it, say so. Make no changes.
```

Now use the correction prompt above. A read-only connection can draft changes in chat. A human editor saves them. If an existing approved integration supports proposed changes and the company enforces independent review, an authorized editor may explicitly request a branch and pull request for that one file. Never give a shared assistant administrative or merge rights.

**Using a local editor with AI?** Open the private copy in your approved tool, fetch the latest version and ask it to read [AGENTS.md](../AGENTS.md) before using the correction prompt. Review the proposed file and destination before saving.

[Connect apps in Grok Bot](https://docs.grok.com/grok-bot/computer-and-apps) · [Review GitHub App permissions](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-github-marketplace-for-your-organizations)
