// Put your Cloudflare Worker address here. Never put an API key in this file.
const WORKER_URL = 'https://YOUR-WORKER.workers.dev';

document.addEventListener('click', async e => {
  const btn = e.target.closest('#rate');
  if (!btn) return;
  e.stopPropagation(); // replaces the claude.ai rating on your own site
  const out = document.getElementById('out');
  const answer = document.querySelector('#app textarea').value.trim();
  out.hidden = false;
  if (!answer) { out.textContent = 'Type an answer first.'; return; }
  btn.disabled = true;
  out.textContent = 'Reading your answer…';
  try {
    const res = await fetch(WORKER_URL, {
      method: 'POST',
      body: JSON.stringify({
        scenario: document.querySelector('#app p').textContent,
        question: document.querySelector('#app p strong').textContent,
        answer
      })
    });
    if (!res.ok) throw new Error('Status ' + res.status);
    out.textContent = await res.text();
  } catch (err) {
    out.textContent = 'Could not rate the answer (' + err.message + ').';
  }
  btn.disabled = false;
}, true);
