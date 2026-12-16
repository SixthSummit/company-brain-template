# Company Brain

One shared brain your company owns. Keep approved answers in a private GitHub repository. Ask Grok in chat, suggest a correction and review the change in GitHub. The next question uses the updated page. No second library to maintain.

**[Start the guided setup →](https://sixthsummit.github.io/company-brain-template/)** · [Use the written instructions](guides/setup.md) · [I was invited](guides/team.md)

> **Already using the brain?** [Connect your existing private repository](https://sixthsummit.github.io/company-brain-template/#connect) or open [the answers](playbook/) in your company’s copy. Keep the same files and history.

## Set up a team in three steps

1. **Make a private copy.** [Open GitHub with Private preselected](https://github.com/new?template_owner=SixthSummit&template_name=company-brain-template&name=company-brain&visibility=private). Select your **company’s organization** as Owner, check **Private**, then create. [No organization yet?](guides/setup.md#1-choose-the-owner)
2. **Answer one question.** In the new private copy, open [How do I suggest a change?](playbook/start-here.md), click the pencil, and fill in the blanks. Have the person responsible check the wording before marking it approved. [See a filled example](examples/answer.md).
3. **Connect the team.** [Invite a reader](guides/access.md) and [connect Grok to GitHub](guides/assistant.md) using individual work accounts. Enable **Reviewed edits** after [choosing a review method](guides/editor.md#before-the-first-edit). [Test one correction](guides/assistant.md#4-test-a-change) together.

### What happens when an answer changes?

| Who | What they do |
| --- | --- |
| Teammate | “That step changed. Can you suggest a correction?” Check the wording and confirm before Grok submits a suggestion in the private repo. |
| Editor | “Show me the change for issue #12.” Check it with the expert, then ask Grok to open a pull request. Editors can also start directly from a conversation. |
| Reviewer | Check the proposed wording and the source in GitHub. Approve the final change and have an authorized person merge it. |
| Everyone | Ask again. The Bot reads the current default branch and cites the updated page. |

This is a setup kit. The company enables its own GitHub connection and review rules. If the connector can only read, keep using it for answers and have an owner save corrections in GitHub. Claude, ChatGPT, Codex and other approved tools can use the [same instructions](docs/prompts.md) when their connector supports the required actions. [GitHub in a browser](guides/team.md) also works without an AI subscription.

## What should we put in it?

| We want to… | Start here |
| --- | --- |
| Get expertise out of someone’s head | [Short interview and copyable prompt](guides/interview.md) |
| Answer a repeat question or document a process | [Answer](templates/answer.md) · [Checklist](templates/process.md) |
| Explain what we do, who owns what, and where work lives | [Company](templates/company.md) · [Systems and roles](templates/systems.md) |
| Make drafts sound like us | [Voice, audience and offers](templates/voice.md) |
| Help a new teammate do a job consistently | [Reusable AI task](templates/skill.md) · [Daily and weekly routine](guides/routine.md) |
| Talk through a correction in a private chat | [Editor prompts and pull requests](guides/editor.md) |
| Approve an edit, retire a page or fix an incorrect answer | [Page review](guides/review.md) |
| Set up a second audience or remove access | [Access and exit checklist](guides/access.md) |
| Run this with a client | [Implementation checklist and handoff](guides/rollout.md) |

## What belongs elsewhere?

Keep active customer records in your CRM, documents in their approved file store, and assignments in the task tracker. Use the brain for **how the team works**. Keep private details, recordings, raw interviews, credentials and customer files out of the repository, including its history, issues and proposed edits.

**One private repository per audience.** People with repository access can see drafts and history. Use another clean private copy and another assistant for a restricted audience. Never turn a populated copy public. Share the [blank template](https://github.com/SixthSummit/company-brain-template) with the next company.

Copies are independent. Updating the public template does not change an existing private brain.
