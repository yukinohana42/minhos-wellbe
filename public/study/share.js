// The text stays selectable when scripting or clipboard access is unavailable.
for (const panel of document.querySelectorAll('.study-messages details')) {
  const button = panel.querySelector('button');
  const message = panel.querySelector('.study-message');
  const status = panel.querySelector('[role="status"]');
  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(message.textContent);
      status.textContent = '紹介文と案内ページのURLをコピーしました。';
    } catch {
      window.getSelection()?.selectAllChildren(message);
      status.textContent = '紹介文を選択して、端末のコピー機能をお使いください。';
    }
  });
  panel.addEventListener('toggle', () => { if (!panel.open) status.textContent = ''; });
}
