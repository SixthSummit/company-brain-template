# Keep one trusted answer

[Home](../README.md) · [Interview an expert](interview.md) · [Refresh the assistant](assistant.md#4-keep-it-current)

A page has an **owner** who keeps the answer current and an **approver** who checks it before the team uses it. For a small team, one accountable person can do both if company policy allows. Decide who may approve each topic before adding it.

## Add a page in your browser

1. Search the private playbook for the topic. Edit the existing page if you find it. Give each answer one home.
2. Open the appropriate file in [templates](../templates/). Click **Copy raw file** or open **Raw** and copy the text.
3. In your private **playbook** folder choose **Add file → Create new file**. Use a short name like `check-a-proof.md`, paste the template and replace the brackets. Leave status **Draft** until review. Avoid personal data even in a draft.
4. Have the owner verify the steps and exceptions against the source. Confirm every reader is allowed to see the page. Record the reviewer and dates in YYYY-MM-DD format. Use **Approved** only after the approver agrees to this exact wording. Commit on the default branch if permitted or use the process below.
5. Open the default branch, check the result and [replace the assistant copy](assistant.md#4-keep-it-current). Test one question. Tell the requester what changed.

## Review with a second person

A **branch** is a proposed version. A **pull request** shows what would change. Both are visible to repository readers.

1. Editor opens the page, selects the pencil and edits the text. When proposing a change to an existing answer, set the proposed version to **Draft** and clear the old approval. Select **Commit changes → Create a new branch** and propose the changes. Choose **Create pull request**. Request the designated reviewer.
2. Reviewer opens **Files changed**. Check the source, audience and wording, request corrections if needed and confirm approval in the review. If the change affects an approved answer that’s now unsafe or wrong, withdraw the old answer immediately.
3. Record approval in the proposed page, including status **Approved**, reviewer and dates. Have the reviewer check the final version via **Files changed → Review changes → Approve**. Authors can’t approve their own pull requests. If branch rules require it, use a second eligible reviewer. Never merge a disputed change.
4. Authorized maintainer merges the approved change and verifies the default branch. Update the assistant. If a new edit changes the meaning, repeat review.

A reviewer checklist is a manual process. To enforce approval, use [branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) where your plan supports it. Require reviewed pull requests on the default branch, dismiss stale approvals and consider restricting bypass. Private organization repositories need an eligible paid plan for protected branches. Otherwise limit Write access to trusted approvers and take suggestions through chat.

## When something changes

- **Review date reached** — stop using the page until the owner rechecks it. Update the dates and approver after approval. Choose the next review date based on how often the rule changes.
- **Two answers disagree** — suspend the affected answers. Ask the owner to settle the difference and put the answer in one place.
- **Wrong or obsolete page** — withdraw it from chat first. Change status to **Retired** and point to the replacement if there is one. Recheck from a fresh chat. You can recover earlier wording with the file’s **History** tab, then submit it for a fresh review.
- **Sensitive information was saved** — restrict access, alert your administrator and follow the company incident process. Revoke any exposed secrets immediately. A normal delete leaves history and downloaded copies behind.

[GitHub file editing](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) · [GitHub review guidance](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
