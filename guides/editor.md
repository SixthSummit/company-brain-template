# Change an answer from chat

[Home](../README.md) · [Connect Grok](assistant.md) · [Interview an expert](interview.md) · [Review a change](review.md)

An editor can speak a correction to the company Bot. Grok shows the difference and can open a **pull request**, a proposed edit in GitHub. A second person checks it and merges it. The team gets the new answer the next time the Bot reads GitHub. No second copy needs maintenance.

## Before the first edit

Do this once in the **company’s private repository**. Have two people available, an editor and a different reviewer with **Write** access. Use their own accounts. A prompt alone cannot enforce review.

**Recommended for most teams** — use GitHub to require a second person’s review. If an equivalent rule is already in place, keep it. Private organization rulesets require GitHub Team or Enterprise. [See GitHub’s plan details](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets).

1. An admin opens **Settings → Rules → Rulesets**. For a new rule, open [the review preset](require-review.json) and choose **Download raw file**. In the private repository select **New ruleset → Import a ruleset** if available. This one-time settings file contains no company answers. Or choose **New branch ruleset**.
2. Confirm the target is the **default branch** only. Set enforcement to **Active** and leave the bypass list empty. Require a pull request and **one approval**, dismiss stale approvals, require approval of the latest push and resolve review discussions. Block force pushes and deletion. Have the author make revisions so the other person can review.
3. Connect [individual GitHub accounts](assistant.md#2-connect-once). In the [guide](https://sixthsummit.github.io/company-brain-template/#connect) choose **GitHub requires approval** and check the confirmation after verification. Test that the editor can read the rule, create a branch and open a pull request. Check the merge stays blocked until review. Don't give the Bot admin or bypass access.

**Manual review** — if your team has no enforced rule, a trusted editor can still use a personal GitHub connection to propose a change. Anyone with Write can also change the live branch directly. Choose **Manual review** and check the box only if every writer is trusted with that power and the company accepts manual review. Name a different reviewer for each proposal. Keep shared logins off.

**Suggestions only** — leave the box clear if you prefer to keep file edits out of the Bot or the connector can’t propose changes. The Bot still reads live answers. An authorized owner [saves checked changes in GitHub](review.md#add-a-page-in-your-browser).

## Say it in your own words

Start a **private** conversation with the connected Bot. Use either the issue number someone submitted or the actual correction. Skip the issue for an editor's own change.

```text
Take a look at suggestion #12 in our private company brain. Check the current answer. Show me the exact change you would make and ask me for anything missing. Give me one question to test it with. Wait for my confirmation before you write anything.
```

```text
We now ask people to include the name of the page when reporting a mistake. Find the right answer and show me what would change. Keep the rest intact.
```

Check the source and the exact wording with the person responsible. Once they agree, fill in the brackets and confirm in chat.

```text
[Accountable role] confirmed this wording on [YYYY-MM-DD] against [source]. Review again on [YYYY-MM-DD]. Record those details on this page. Open one pull request in our private brain for this change and send me its link here. Leave approval and merging to us.
```

The editor supplies the real content sign-off. The Bot may record it on the proposal. If approval is missing, the page remains **Draft**. A human reviewer still has to approve the final change in GitHub. Never treat the issue, a chat message about access, or the Bot’s reply as GitHub approval.

## Finish in GitHub

- Open the returned link. Check the **private company name**, target branch and **Files changed**. Confirm only the intended page changed and it is ready for the team. If it needs work, have the author revise it and review the final version.
- The second person selects **Review changes → Approve → Submit review**. An authorized human selects **Merge pull request** or the allowed merge method. Approval alone does not publish. If the description includes `Closes #12` for a real issue here, GitHub closes that issue on merge to the default branch.
- [Ask again](assistant.md#4-test-a-change). Check the wording and the new source link. If no pull request link came back, check **Pull requests** and **Branches** before retrying. A draft in chat alone changes nothing.

[GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository) · [Review requirements](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · [Issue links](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) · [GitHub App permissions](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-github-marketplace-for-your-organizations)
