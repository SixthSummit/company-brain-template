'use strict';

// All state lives in this tab. The guide never calls GitHub or handles a login.
const get = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
let prompts;
let existing = location.hash === '#connect';
// GitHub also resolves the old personal repository URL after the transfer.
const publicSources = new Set(['sixthsummit/company-brain-template', 'corsilva94/company-brain-template']);
let step = 1;
let repoUrl = '';
let copyTimer;

function switchView() {
  const invited = location.hash === '#invited';
  if (!invited && existing !== (location.hash === '#connect')) {
    existing = location.hash === '#connect';
    step = 1;
    clearApproval();
    get('private').checked = false;
    get('reviewed').checked = false;
    get('review-method').value = 'required';
    get('error').hidden = true;
  }
  get('switch-mode').href = invited ? (existing ? '#connect' : '#owner') : '#invited';
  get('new-brain').hidden = existing;
  get('existing-brain').hidden = !existing;
  get('answer-step').hidden = existing;
  get('head-1').textContent = existing ? 'Connect your existing brain.' : 'Make a private copy.';
  get('next-label').textContent = existing ? 'Connect your team' : 'Add the first answer';
  get('label-1').textContent = existing ? 'Step 1 of 3' : 'Step 1 of 4';
  get('label-3').textContent = existing ? 'Step 2 of 3' : 'Step 3 of 4';
  get('label-4').textContent = existing ? 'Step 3 of 3' : 'Step 4 of 4';
  get('switch-mode').textContent = invited ? 'Owner setup' : 'I was invited';
  get('progress').hidden = invited;
  get('reader-label').hidden = !invited;
  all('.canvas > section').forEach(panel => {
    panel.hidden = panel.id !== (invited ? 'invited' : 'step-' + step);
  });
  all('#progress li').forEach((item, i) => {
    const n = i + 1;
    item.classList.toggle('done', n < step);
    item.querySelector('span').textContent = n < step ? '✓' : (existing && n > 2 ? n - 1 : n);
    if (n === step) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
  get('feedback').textContent = '';
  if (!invited && step === 3) updateMode();
}

function navigate() {
  switchView();
  document.querySelector('.canvas section:not([hidden]) h1').focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function goTo(n) {
  step = n;
  navigate();
}

function repoError(message, id) {
  get('error').textContent = message;
  get('error').hidden = false;
  get(id).focus();
}

function resetChecks() {
  all('#checks input').forEach(input => { input.checked = false; });
  get('success').hidden = true;
}

function clearApproval() {
  get('approved').checked = false;
  get('saved').checked = false;
  get('to-3').disabled = true;
  resetChecks();
}

function setRepo() {
  const raw = get('repo').value.trim();
  // Accept only a repository root, with no credentials, query, port or fragment.
  const match = /^https:\/\/github\.com\/([a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?)\/([a-z0-9_.-]{1,100})\/?$/i.exec(raw);
  if (!match || match[1].includes('--') || /^\.{1,2}$|\.git$/i.test(match[2])) {
    return repoError('Use the main repository page, like https://github.com/your-company/company-brain. Leave off any file paths.', 'repo');
  }
  const path = match[1] + '/' + match[2];
  if (publicSources.has(path.toLowerCase()) || ['example/brain', 'your-company/company-brain', 'org/repo'].includes(path.toLowerCase())) {
    return repoError('That’s the template or an example. Open your own private copy and use its address.', 'repo');
  }
  if (!get('private').checked) {
    return repoError('Check the owner and the Private badge on GitHub, then tick the box.', 'private');
  }
  repoUrl = 'https://github.com/' + path;
  all('.repo-link').forEach(link => { link.href = repoUrl + link.dataset.path; });
  get('error').hidden = true;
  renderPage();
  goTo(existing ? 3 : 2);
}

function formatDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

function renderPage() {
  const owner = get('owner').value;
  const approved = get('approved').checked;
  const status = approved ? 'Approved' : 'Draft';
  const route = {
    'Team chat': 'Message the ' + owner.toLowerCase() + ' in the team chat.',
    'Email': 'Email the ' + owner.toLowerCase() + ' at their work address.',
    'Help desk': 'Open a help desk request for the ' + owner.toLowerCase() + '.',
    'Weekly team meeting': 'Bring your suggestion to the ' + owner.toLowerCase() + ' at the weekly team meeting.'
  }[get('route').value];
  const answer = 'If you use chat, describe the correction and confirm the draft. If you have no Bot or no issue link, use this backup route. ' + route + ' Include the page title, suggested wording and a source. Leave customer details out.';
  const followUp = 'The ' + owner.toLowerCase() + ' checks the suggestion. Once reviewed and saved in GitHub, the updated answer is available to everyone with access. Ask again and check the source.';
  const today = new Date();
  const later = new Date(today);
  later.setDate(later.getDate() + 90);
  const reviewed = formatDate(today);
  get('answer').textContent = answer;
  get('follow-up').textContent = followUp;
  get('preview-state').textContent = status + ' · Staff';
  get('page-content').textContent = [
    '# How do I suggest a change?', '',
    '- **Status** ' + status,
    '- **Audience** Staff',
    '- **Owner** ' + owner,
    '- **Approved by** ' + (approved ? owner : '[reviewer]'),
    '- **Last reviewed** ' + (approved ? reviewed : '[YYYY-MM-DD]'),
    '- **Review by** ' + (approved ? formatDate(later) : '[YYYY-MM-DD]'),
    '- **Source** ' + (approved ? owner + ' confirmation, ' + reviewed : '[team decision]'),
    '', '## Answer', '', answer, '', '## What happens next', '', followUp
  ].join('\n');
}

// One public, static prompt file serves the web guide and the written guide.
// The request has no form values, repository names, logins or query parameters.
async function loadPrompts() {
  try {
    const response = await fetch('./prompts.md', {
      credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', cache: 'no-store'
    });
    if (!response.ok) throw new Error('Missing prompts');
    const raw = await response.text();
    const blocks = [...raw.matchAll(/^```text\r?\n([\s\S]*?)\r?\n```\s*$/gm)].map(match => match[1]);
    if (blocks.length !== 5 || !blocks[1].startsWith('Only in a private chat') ||
        !blocks[2].startsWith('Verify that GitHub requires') || !blocks[3].startsWith('The company reviews pull') ||
        !blocks[4].startsWith('Stop at')) {
      throw new Error('Unrecognized prompt format');
    }
    prompts = blocks;
    updateMode();
  } catch {
    get('prompt-error').hidden = false;
    get('prompt-preview').hidden = true;
    get('copy-bot').disabled = true;
  }
}

function updateMode() {
  const chat = document.querySelector('input[name="mode"]:checked').value === 'chat';
  const reviewed = chat && get('reviewed').checked;
  const slug = repoUrl.slice('https://github.com/'.length);
  const manual = get('review-method').value === 'manual';
  get('review-confirm').textContent = manual
    ? 'I trust everyone with Write access to publish changes. We will check each pull request manually.'
    : 'I verified GitHub requires another person’s approval and editors can’t bypass it.';
  get('manual-warning').hidden = !manual;
  get('chat-mode').hidden = !chat;
  get('github-mode').hidden = chat;
  get('edit-state').textContent = reviewed
    ? 'Reviewed edits selected. Use individual accounts with Write access for editors and Read for staff.'
    : 'Suggestions only. Staff can still ask questions and submit suggestions. The owner saves approved changes in GitHub.';
  if (prompts && slug) {
    const selected = reviewed ? [prompts[0], prompts[1], prompts[manual ? 3 : 2]] : [prompts[0], prompts[4]];
    get('bot-text').textContent = selected.join('\n\n').replaceAll('ORG/REPO', slug);
    get('copy-bot').textContent = 'Copy Bot instructions';
    get('copy-bot').disabled = false;
  }
  get('invite').textContent = chat
    ? 'Accept your GitHub invitation. Open [private Bot link] with your work account and connect your own GitHub when prompted. Ask “How do I suggest a change?” and let me know which page it used. Leave customer details out.'
    : 'Open our private company brain at ' + repoUrl + '/tree/HEAD/playbook\nAccept your GitHub invite using your own account. Open start-here.md and tell me how you’d suggest a change.';
  get('test-edit').hidden = !chat;
  get('test-action').textContent = reviewed
    ? 'Show me one harmless clarification to playbook/start-here.md. Ask me for the source and the reviewer’s confirmation. Wait for my go-ahead, then open a pull request in our private brain for review. Leave merging to us.'
    : 'Help me suggest a small clarification to playbook/start-here.md. Show me what would change and wait for my confirmation before submitting an issue.';
  get('publish-step').textContent = reviewed
    ? 'Try this as an editor. Check the old answer still appears while the pull request is open. Have the reviewer approve it and a person merge it. Then ask again.'
    : 'Have the owner review and save the change once in GitHub. Then ask again.';
  get('scope-test').textContent = chat
    ? 'Grok cites the correct GitHub page and says when an answer is missing. The reader cannot edit files.'
    : 'Their effective GitHub role is Read and they’re authorized to see the entire repository and its history.';
  get('change-test').textContent = chat
    ? 'The original chat and a second person’s new chat both show the updated wording and new GitHub version.'
    : 'After the owner saves a correction, the reader sees the new wording on the default branch.';
}

async function copyText(button) {
  const target = get(button.dataset.copy);
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(target.textContent);
    button.textContent = 'Copied ✓';
    button.disabled = true;
    setTimeout(() => { button.textContent = original; button.disabled = false; }, 1800);
    get('feedback').textContent = 'Copied to your clipboard.';
  } catch {
    const parent = target.closest('details');
    if (parent) parent.open = true;
    const range = document.createRange();
    range.selectNodeContents(target);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    target.scrollIntoView({block:'center'});
    get('feedback').textContent = 'Text selected. Use Copy on your device or press Ctrl+C or ⌘C.';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { get('feedback').textContent = ''; }, 4500);
}

get('repo').addEventListener('input', () => {
  get('private').checked = false;
  get('reviewed').checked = false;
  get('review-method').value = 'required';
  get('error').hidden = true;
  clearApproval();
});
get('repo').addEventListener('keydown', event => { if (event.key === 'Enter') setRepo(); });
get('private').addEventListener('change', () => { get('error').hidden = true; });
get('to-2').addEventListener('click', setRepo);
get('to-3').addEventListener('click', () => { if (get('saved').checked) goTo(3); });
all('#owner, #route').forEach(field => field.addEventListener('change', () => {
  clearApproval();
  renderPage();
}));
get('approved').addEventListener('change', () => {
  get('saved').checked = false;
  get('to-3').disabled = true;
  resetChecks();
  renderPage();
});
get('saved').addEventListener('change', () => { get('to-3').disabled = !get('saved').checked; });
get('review-method').addEventListener('change', () => {
  get('reviewed').checked = false;
  resetChecks();
  updateMode();
});
all('input[name="mode"], #reviewed').forEach(input => input.addEventListener('change', () => {
  resetChecks();
  updateMode();
}));
all('[data-step]').forEach(button => button.addEventListener('click', () => {
  const target = Number(button.dataset.step);
  goTo(existing && target === 2 ? 1 : target);
}));
all('[data-copy]').forEach(button => button.addEventListener('click', () => copyText(button)));
all('#checks input').forEach(input => input.addEventListener('change', () => {
  get('success').hidden = !all('#checks input').every(item => item.checked);
}));
window.addEventListener('hashchange', navigate);
switchView();
loadPrompts();
