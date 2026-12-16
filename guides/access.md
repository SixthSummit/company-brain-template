# Give the right people access

[Home](../README.md) · [Teammate instructions](team.md) · [Chat setup](assistant.md) · [Troubleshooting](help.md)

**Can this person read every file, past version and proposed change?** If there is any doubt, withhold access and [separate the audiences](#when-two-groups-should-see-different-things). A folder name, an AI instruction or a hidden link cannot limit what a repository reader can access.

**One link for staff** is possible with a [dedicated read-only connection](staff-link.md). Use the roles below for the standard setup.

## Choose the smallest role

| Person | Access |
| --- | --- |
| Staff who ask questions or suggest changes | **Read** for the correct private repository. For chat, also invite them to the [Team Bot](assistant.md) as a Collaborator using their own GitHub login. |
| Editor who proposes changes | **Write** in that repository, individual GitHub sign-in, [agreed review process](editor.md#before-the-first-edit) for Bot edits. |
| Reviewer | A different person with **Write** who checks the exact change in GitHub. Keep this group small. |
| Person responsible for access and settings | **Admin** for that repository. Keep a company backup. |
| Implementation partner | Temporary, named access to the specific repository, usually Read or Write. Agree an end date. |
| External group or other client | A separate, clean library and separately permissioned assistant, or no access. |

These role choices assume an organization-owned repository. Review how GitHub app permissions, effective user roles and branch rules interact. The assistant’s instructions cannot enforce permissions. Avoid a shared password, shared personal token or shared staff GitHub account.

## Invite one reader or editor

1. Open your company’s private repository. Select **Settings → Collaborators & teams**. If you don’t see Settings, ask a repository admin.
2. Beside **Manage access**, choose **Add people**. Search for the teammate’s verified GitHub username. Confirm it with them first.
3. Choose **Read** for readers or **Write** for trusted editors. Confirm the invitation. They sign in with their own account and accept the invitation.
4. Check their effective role. An existing team or organization permission can give more access. Check for **Mixed roles** and review **organization → Settings → Member privileges → Base permissions**. Organization owners always have admin access.
5. Select **Code → playbook** on the default branch, copy its browser address and use the message below. Test from their actual account.

## Add a group

From your organization, choose **Teams → New team**, name it (for example, Playbook Readers) and create it. Add only the intended organization members through the team’s **Members** tab. Use separate teams for readers and editors. Avoid a parent team with wider inherited permissions.

In the repository, open **Settings → Collaborators & teams → Add teams**. Choose the team and its role. The team can now use the same private link. Outside collaborators need a direct invitation and may require an additional seat under your plan.

## Copy a welcome message

Replace the brackets and send through your company’s normal channel after inviting the person.

```text
Open our team playbook at [private playbook link]
Accept your GitHub invite with your own account, open the link and select start-here.md.
Please tell me where you’d send a correction. If the link doesn’t open, tell me which account you used.
```

## When two groups should see different things

1. Start from the **blank public template** again. [Create a second private copy](https://github.com/new?template_owner=SixthSummit&template_name=company-brain-template&name=partner-playbook&visibility=private) in the company organization. Confirm the owner and Private badge. Do not fork, rename or duplicate the staff repository.
2. Have the approver review each page specifically for this group. Rewrite it for this audience, set **Audience** to **Partners**, and remove staff-only references, contacts, pricing, private links and record details. Never put restricted text in this repository, even in a draft or an old version.
3. Connect a separate, invite-only assistant to the partner repository. Change the configured audience everywhere to **Partners**. Use individual accounts with **Read** on that clean repository only. Never give partners a staff account, staff connection, staff team or staff Bot link. Keep partner access off until the client authorizes it and the isolation test passes.
4. Test from a non-admin account. Check that staff-only questions produce no content, staff links fail, and the person cannot reach the staff assistant. If the provider cannot isolate the audience, keep access closed.

## Remove access and prove it

Use this for a departure, role change or handoff. Practice it with an authorized test member before expanding access.

- [ ] Transfer ownership of assistants and recovery access to company-controlled accounts before removing an owner. Confirm the backup can administer them.
- [ ] In the assistant’s sharing controls remove the person, any group that still grants them access and any shared-channel route. Revoke relevant workspace membership, connected logins and sessions as appropriate. Check separate assistants too.
- [ ] In **Settings → Collaborators & teams → Manage access**, remove direct access. For team-based access, remove the person from the granting team. Review inherited roles, pending invitations, other repositories, apps, keys and external sharing links. Remove temporary implementer access as agreed.
- [ ] Have the removed test member open the old links in a fresh session with their own account. Confirm they cannot open either resource or start a new query. Have a remaining member confirm normal access. Record the tester, date, result and any remediation in the company’s access register.
- [ ] Revoke exposed credentials at their source. Follow company policy for previously downloaded files, messages and local copies. Removing GitHub access cannot recall an existing copy.

[GitHub access steps](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-teams-and-people-with-access-to-your-repository) · [Organization roles](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization) · [Teams](https://docs.github.com/en/organizations/organizing-members-into-teams/creating-a-team) · [Removing a collaborator](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository)
