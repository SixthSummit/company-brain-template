# Owner setup

[Home](../README.md) · [Invited teammate](team.md) · [Guided setup](https://sixthsummit.github.io/company-brain-template/)

You need a company GitHub organization, a person who knows the answer and one teammate to test it. The standard setup uses individual GitHub accounts. For a company-managed read-only connection, see [staff access with just a Bot link](staff-link.md). For reviewed edits, the editor and reviewer must be different people.

**Already have a private brain?** [Connect the same repository](https://sixthsummit.github.io/company-brain-template/#connect). Skip to step 4 if it already contains an approved Staff page.

## 1. Choose the owner

Use the **company’s GitHub organization**. Think of it as the company account that holds shared folders, called repositories. An employee or implementation partner can leave without taking the playbook with them.

- **Already have one?** Ask an organization owner for permission to create a private repository or have them do the next step. Check who already has access through the organization.
- **New to GitHub?** [Create your individual account](https://docs.github.com/en/account-and-profile/how-tos/account-management/creating-an-account-on-github), verify your email and enable two-factor authentication. Use separate logins. Click your profile picture → **Organizations → New organization**. Choose a suitable plan, enter the company’s organization name and contact, and follow GitHub’s prompts. A free organization can start with manual review. Name a second trusted owner for recovery.
- **Check the default.** Organization → **Settings → Member privileges → Base permissions**. For a new, dedicated organization choose **None** to invite people explicitly. A change here affects *every* repository in an existing organization. If broader access already exists, have its owner resolve it before adding information. Organization owners have access to all repositories.

## 2. Make one private copy

1. Sign in. [Open the copy form](https://github.com/new?template_owner=SixthSummit&template_name=company-brain-template&name=company-brain&visibility=private). Or visit the [public template](https://github.com/SixthSummit/company-brain-template) → **Use this template → Create a new repository**.
2. Look for the template **SixthSummit/company-brain-template**. Set **Owner** to your company organization and name the new repository **company-brain**. Leave **Include all branches** off if offered.
3. Select **Private**, then **Create repository**. On the new page check the name at the top reads **your organization / company-brain** and the badge reads **Private**. Bookmark it.
4. Open **Settings → Collaborators & teams** and confirm the people and apps with access. Keep GitHub Pages off for client copies. If the owner or visibility is wrong, stop before adding information. Start a clean private copy under the right owner.

**If you’re looking at the public template, stop.** All edits happen in the private copy. Don’t fork it, download a separate copy for each person or add company details to a public issue.

## 3. Give the team one real answer

Start with “How do I suggest a change?” It gives everyone a way to fix the next answer they find.

1. In your private copy open **playbook → start-here.md**. Select the pencil (**Edit this file**).
2. Replace each bracketed item. Choose **Staff** for an internal playbook. Name the responsible role, the approved contact route and what happens next. Pick a real review date and a later date to check again. [Fictional example](../examples/answer.md).
3. Show the text to the person responsible. After they agree, record the reviewer, change **Draft** to **Approved** and check **Preview**. If you need review first, [propose the edit](review.md#review-with-a-second-person).
4. Select **Commit changes** (GitHub’s Save button), describe the change and save it on the default branch if permitted. If prompted to create a branch, follow [the review steps](review.md#review-with-a-second-person). Reopen the file on the default branch and check it.

## 4. Give someone access

1. Confirm the person may see this repository’s whole history and proposed changes. [Invite a reader](access.md) with their own account. Give Write only to your named editors and reviewers.
2. [Connect your shared Grok Bot](assistant.md) or use another approved assistant with live GitHub access. Choose individual accounts and give your teammate the private Bot link. For GitHub without chat, send the private playbook link instead.
3. For edits from chat, [choose a review method](editor.md#before-the-first-edit) and check the confirmation to enable **Reviewed edits**. The Bot can propose a change on a branch. Only a human publishes. With **Suggestions only**, have the owner save a reviewed correction directly in GitHub.

## 5. Try it from their account

Ask **“How do I suggest a change?”** Check the role, channel and source. Have an editor propose one small clarification. It should appear in answers only after review and publication on the default branch. Ask again from a second account. [See the complete test](assistant.md#4-test-a-change).

[Fix a setup issue](help.md) · [Add your next answer](interview.md) · [Full handoff test](rollout.md)

[GitHub organization setup](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/creating-a-new-organization-from-scratch) · [Base permissions](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization) · [Template copies](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)
