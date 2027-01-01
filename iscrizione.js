// La domanda si compila e si stampa nel browser: nessun dato viene inviato o salvato dal sito
const $ = id => document.getElementById(id);
const EMAIL = 'ilsellinospiritato@gmail.com';
const form = $('domanda');
form.querySelector('[type=submit]').disabled = false;

// Codice fiscale: 16 caratteri con carattere di controllo, oppure 11 cifre (provvisorio)
function cfValido(cf) {
  if (/^\d{11}$/.test(cf)) return true;
  if (!/^[A-Z]{6}[\dLMNP-V]{2}[A-EHLMPRST][\dLMNP-V]{2}[A-Z][\dLMNP-V]{3}[A-Z]$/.test(cf)) return false;
  const dispari = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21, 2, 4, 18, 20, 11, 3, 6, 8, 12, 14, 16, 10, 22, 25, 24, 23];
  let somma = 0;
  for (let i = 0; i < 15; i++) {
    const n = /\d/.test(cf[i]) ? +cf[i] : cf.charCodeAt(i) - 65;
    somma += i % 2 ? n : dispari[n];
  }
  return cf[15] === String.fromCharCode(65 + somma % 26);
}

function controllaCf() {
  const c = $('cf');
  c.value = c.value.toUpperCase().replace(/\s/g, '');
  c.setCustomValidity(!c.value || cfValido(c.value) ? '' : 'Controlla il codice fiscale: sembra esserci un errore.');
}
$('cf').addEventListener('change', controllaCf);
$('cf').addEventListener('input', () => $('cf').setCustomValidity(''));

const limite = new Date();
limite.setFullYear(limite.getFullYear() - 18);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
$('nascita').max = iso(limite);
function controllaEta() {
  const n = $('nascita');
  n.setCustomValidity(n.value && n.value > n.max ? 'Per iscriverti da qui devi avere almeno 18 anni. Se ne hai meno, scrivici.' : '');
}
$('nascita').addEventListener('input', controllaEta);

function elenco(dl, righe) {
  dl.replaceChildren(...righe.flatMap(([k, v]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v;
    return [dt, dd];
  }));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  controllaCf(); controllaEta();
  if (!form.reportValidity()) return;
  const v = id => $(id).value.trim();
  const scelta = n => form.querySelector(`[name=${n}]:checked`).value;
  const quota = scelta('quota');
  elenco($('dati'), [
    ['Nome e cognome', `${v('nome')} ${v('cognome')}`],
    ['Nascita', `${v('luogo')}, ${v('nascita').split('-').reverse().join('/')}`],
    ['Codice fiscale', v('cf')],
    ['Residenza', `${v('via')}, ${v('cap')} ${v('comune')}`],
    ['Email', v('email')],
    ['Telefono', v('tel')],
    ['Quota 2027', `${PAGAMENTI.quota} €, ${quota}`]
  ]);
  elenco($('consensi'), [
    ['Notizie e inviti per email', scelta('notizie')],
    ['Pubblicazione di foto e video sul sito, sui social e sui materiali stampati dell’associazione', scelta('immagini')]
  ]);
  $('oggi').textContent = new Date().toLocaleDateString('it-IT');
  const ricorrente = quota.includes('rinnovo'), online = quota.startsWith('con carta');
  $('paga-singolo').hidden = !online || ricorrente;
  $('paga-ricorrente').hidden = !ricorrente;
  if ($('attesa-paga')) $('attesa-paga').hidden = false;
  $('passo-quota').textContent = ricorrente ? 'Attiva il rinnovo automatico della quota con la tua carta. Puoi disdirlo quando vuoi.'
    : 'Paga la quota con la tua carta.';
  $('passo-quota').hidden = !online;
  $('passo-bonifico').hidden = online;
  $('compila').hidden = true;
  $('pronta').hidden = false;
  scrollTo(0, 0);
  $('titolo-pronta').focus({ preventScroll: true });
});

$('modifica').addEventListener('click', () => {
  $('pronta').hidden = true;
  $('compila').hidden = false;
  scrollTo(0, 0);
});
$('stampa').addEventListener('click', () => print());
$('posta').addEventListener('click', () => {
  const testo = `Ciao,\nallego la mia domanda di ammissione a socio, firmata.\n\n${$('nome').value.trim()} ${$('cognome').value.trim()}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Domanda di ammissione a socio')}&body=${encodeURIComponent(testo)}`;
});
