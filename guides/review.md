# Keep one trusted answer

[Home](../README.md) · [Interview an expert](interview.md) · [Edit from chat](editor.md) · [Verify the live answer](assistant.md#4-test-a-change)

A page has an **owner** who keeps the answer current and an **approver** who checks it before the team uses it. For a small team, one accountable person can do both if company policy allows. Decide who may approve each topic before adding it.

## Add a page in your browser

1. Search the private playbook for the topic. Edit the existing page if you find it. Give each answer one home.
2. Open the appropriate file in [templates](../templates/). Click **Copy raw file** or open **Raw** and copy the text.
3. In your private **playbook** folder choose **Add file → Create new file**. Use a short name like `check-a-proof.md`, paste the template and replace the brackets. Leave status **Draft** until review. Avoid personal data even in a draft.
4. Have the owner verify the steps and exceptions against the source. Confirm every reader is allowed to see the page. Record the reviewer and dates in YYYY-MM-DD format. Use **Approved** only after the approver agrees to this exact wording. Commit on the default branch if permitted or use the process below.
5. Check the page on the default branch and [test the live answer](assistant.md#4-test-a-change). Tell the requester what changed.

## Review with a second person

A **branch** is a proposed version. A **pull request** shows what would change. Both are visible to repository readers.

1. Start with [an editor’s proposal from chat](editor.md#say-it-in-your-own-words) or open the page in GitHub, select the pencil and edit the text. If Grok opened a pull request with the exact content sign-off already recorded, skip to step 2. When proposing a change to an existing answer, set the proposed version to **Draft** and clear the old approval. Select **Commit changes → Create a new branch** and propose the changes. Choose **Create pull request**. Request the designated reviewer.
2. Reviewer opens **Files changed**. Check the source, audience and wording, request corrections if needed and confirm approval in the review. If the change affects an approved answer that’s now unsafe or wrong, withdraw the old answer immediately.
3. If needed, have the author record the expert’s confirmation on the proposed page, including status **Approved**, reviewer and dates. Have the reviewer check the final version via **Files changed → Review changes → Approve**. Authors can’t approve their own pull requests. If branch rules require it, use a second eligible reviewer. Never merge a disputed change.
4. Authorized maintainer merges the approved change and verifies the default branch. Ask the same question again. Check the new source link. Any new edit needs review.

The [review preset](editor.md#before-the-first-edit) lets GitHub enforce review. A checklist on its own cannot do that. For manual review, limit GitHub Write to trusted editors authorized to publish. If that access would be too broad, keep the Bot on **Suggestions only**.

## When something changes

- **Review date reached** — stop using the page until the owner rechecks it. Update the dates and approver after approval. Choose the next review date based on how often the rule changes.
- **Two answers disagree** — suspend the affected answers. Ask the owner to settle the difference and put the answer in one place.
- **Wrong or obsolete page** — pause affected answers while correcting the source. Change status in GitHub to **Retired** and point to the replacement if there is one. Recheck from a fresh chat. You can recover earlier wording with the file’s **History** tab, then submit it for a fresh review.
- **Sensitive information was saved** — restrict access, alert your administrator and follow the company incident process. Revoke any exposed secrets immediately. A normal delete leaves history and downloaded copies behind.

[GitHub file editing](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) · [GitHub review guidance](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
