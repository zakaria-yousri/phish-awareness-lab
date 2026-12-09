const scenarios = [
  {
    type: 'SHARED DOCUMENT',
    title: 'A file needs your attention',
    context: 'A message says a colleague shared a document and asks you to sign in immediately.',
    url: 'https://drive.google.com.secure-login.example.test/review',
    hostname: 'The hostname ends in example.test. The familiar brand appears only as part of a longer subdomain.',
    choices: [
      'Trust it because the URL contains the service name',
      'Open the service from a known bookmark and report the unexpected message',
      'Reply to the message and ask the sender to confirm the link',
    ],
    correct: 1,
    explanation: 'Brand text inside a hostname does not prove who controls it. Verify through a route you already trust.',
  },
  {
    type: 'MFA RESET',
    title: 'A one-time code is requested',
    context: 'A support message claims your account will be locked unless you share a one-time sign-in code.',
    url: 'https://accounts.example-login.test/mfa?return=microsoft',
    hostname: 'The host is accounts.example-login.test. The word microsoft appears only in a query parameter, not the hostname.',
    choices: [
      'Share the code so support can keep the account open',
      'Use the official app or a known bookmark, then report the request',
      'Open the link because the message uses the right product name',
    ],
    correct: 1,
    explanation: 'Never share a one-time code. Visit the service through a known route and report unsolicited code requests.',
  },
  {
    type: 'PAYROLL NOTICE',
    title: 'A routine update looks plausible',
    context: 'A payroll notice has no obvious spelling errors, but you were not expecting it.',
    url: 'https://hr.example.test/employee/payroll-update',
    hostname: 'This fictional hostname alone cannot prove whether a real message is trustworthy. Context and an independent route matter.',
    choices: [
      'Enter your password to see whether the page looks legitimate',
      'Forward it to everyone to ask if they received it too',
      'Open the HR portal from your company bookmark or app and check there',
    ],
    correct: 2,
    explanation: 'A plausible-looking link is not proof of trust. Check the notice through a known HR portal and follow your reporting process.',
  },
];

const stepLabel = document.querySelector('#step-label');
const progressBar = document.querySelector('#progress-bar');
const scenarioType = document.querySelector('#scenario-type');
const title = document.querySelector('#scenario-title');
const context = document.querySelector('#scenario-context');
const url = document.querySelector('#sample-url');
const inspectButton = document.querySelector('#inspect');
const hostname = document.querySelector('#hostname');
const choices = document.querySelector('#choices');
const feedback = document.querySelector('#feedback');
const nextButton = document.querySelector('#next');

let current = 0;
let score = 0;

function renderScenario() {
  const scenario = scenarios[current];
  stepLabel.textContent = `SCENARIO ${String(current + 1).padStart(2, '0')} / ${String(scenarios.length).padStart(2, '0')}`;
  progressBar.style.width = `${(current / scenarios.length) * 100}%`;
  scenarioType.textContent = scenario.type;
  title.textContent = scenario.title;
  context.textContent = scenario.context;
  url.textContent = scenario.url;
  hostname.hidden = true;
  hostname.textContent = '';
  inspectButton.textContent = 'Reveal hostname';
  inspectButton.setAttribute('aria-expanded', 'false');
  feedback.textContent = '';
  feedback.className = 'feedback';
  nextButton.hidden = true;
  nextButton.textContent = current === scenarios.length - 1 ? 'See your result →' : 'Next scenario →';
  choices.replaceChildren();
  scenario.choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.type = 'button';
    button.textContent = choice;
    button.addEventListener('click', () => choose(index));
    choices.append(button);
  });
}

function choose(index) {
  const scenario = scenarios[current];
  const correct = index === scenario.correct;
  if (correct) score += 1;
  [...choices.children].forEach((button, i) => {
    button.disabled = true;
    if (i === scenario.correct) button.classList.add('correct');
    else if (i === index) button.classList.add('incorrect');
  });
  feedback.textContent = `${correct ? 'Good choice.' : 'Not quite.'} ${scenario.explanation}`;
  feedback.classList.add(correct ? 'good' : 'review');
  nextButton.hidden = false;
}

inspectButton.addEventListener('click', () => {
  const parsed = new URL(scenarios[current].url);
  hostname.textContent = `Parsed hostname: ${parsed.hostname}. ${scenarios[current].hostname}`;
  hostname.hidden = false;
  inspectButton.textContent = 'Hostname revealed';
  inspectButton.setAttribute('aria-expanded', 'true');
});

nextButton.addEventListener('click', () => {
  if (current >= scenarios.length) {
    current = 0;
    score = 0;
    inspectButton.hidden = false;
    renderScenario();
    return;
  }
  current += 1;
  if (current < scenarios.length) {
    renderScenario();
    return;
  }
  progressBar.style.width = '100%';
  scenarioType.textContent = 'LESSON COMPLETE';
  stepLabel.textContent = 'FINISHED';
  title.textContent = `You chose a safe route ${score} out of ${scenarios.length} times.`;
  context.textContent = 'The safest habit is to verify unexpected requests through a bookmark or official app.';
  url.textContent = 'No credentials were requested or collected.';
  inspectButton.hidden = true;
  hostname.hidden = true;
  choices.replaceChildren();
  feedback.textContent = 'Keep the routine: pause, verify independently, then report.';
  feedback.className = 'feedback good';
  nextButton.textContent = 'Restart lesson ↺';
});

renderScenario();
