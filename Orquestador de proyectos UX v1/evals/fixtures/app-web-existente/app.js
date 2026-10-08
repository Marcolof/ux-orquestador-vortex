let slot = null;
function go(id) {
  if (id === 'agenda') {
    const d = document.getElementById('dni').value;
    if (!/^\d{7,8}$/.test(d)) { document.getElementById('err').hidden = false; return; }
  }
  document.querySelectorAll('.screen').forEach(s => s.hidden = s.id !== id);
  if (id === 'confirmar') document.getElementById('resumen').textContent = document.getElementById('esp').value + ' — ' + slot;
}
function pick(el) {
  document.querySelectorAll('.slot').forEach(s => s.classList.remove('sel'));
  el.classList.add('sel');
  slot = el.textContent;
  document.getElementById('next').disabled = false;
}
