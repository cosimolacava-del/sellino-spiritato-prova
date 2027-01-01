// Dieci esagoni: nove vittime a piedi o in bici, una no
document.querySelector('.dieci').innerHTML = '<i></i>'.repeat(10);

// Il modulo prepara un'email: nessun dato passa dal sito
const EMAIL = 'ilsellinospiritato@gmail.com';
const modulo = document.getElementById('modulo');
modulo.querySelector('button').disabled = false;
modulo.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const testo = `Ciao,\nsono ${v('nome')}.\nVorrei: ${v('motivo').toLowerCase()}.\n\n${v('messaggio')}`.trim();
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(v('motivo'))}&body=${encodeURIComponent(testo)}`;
  document.getElementById('esito').textContent = `Se la posta non si apre, scrivi a ${EMAIL}`;
});
