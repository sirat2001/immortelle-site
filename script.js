let n = 0;
document.querySelectorAll('.add').forEach(b => b.onclick = () => {
  document.getElementById('count').textContent = ++n;
});
const filters = document.querySelectorAll('[data-f]');
filters.forEach(b => b.onclick = () => {
  filters.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.card').forEach(c =>
    c.hidden = b.dataset.f !== 'all' && c.dataset.c !== b.dataset.f);
});
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  document.getElementById('msg').textContent = 'This is a demo form. Connect it to your server to save emails.';
};
