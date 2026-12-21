const modal = document.getElementById('modal');
const notice = document.getElementById('notice');
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('startBtn').addEventListener('click', () => {
  modal.hidden = false;
});
document.getElementById('closeModal').addEventListener('click', () => modal.hidden = true);
document.getElementById('gotIt').addEventListener('click', () => modal.hidden = true);
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.hidden = true;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') modal.hidden = true;
});

document.querySelectorAll('.mode-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.mode-card').forEach((item) => item.classList.remove('selected'));
    card.classList.add('selected');
    notice.textContent = card.dataset.mode === 'video'
      ? 'Video chat is planned for a future release. Text chat preview is available now.'
      : 'Text chat preview selected. Press “Find a stranger” to try the demo.';
  });
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('how').scrollIntoView({behavior:'smooth'});
});
