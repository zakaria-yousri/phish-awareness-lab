const feedback = document.querySelector('#feedback');
const link = document.querySelector('#link');

function explain() {
  const parsed = new URL(link.textContent);
  feedback.textContent = `Training clue: the registered domain is “${parsed.hostname}”. This is a fictional example domain; don't enter credentials from a message link. Visit the service through a trusted bookmark.`;
  feedback.style.color = 'var(--mint)';
}

document.querySelectorAll('[data-answer]').forEach((button) => {
  button.addEventListener('click', explain);
});
link.addEventListener('click', explain);
