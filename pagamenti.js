// UNICO PUNTO DA COMPILARE per quota e pagamenti online.
// I collegamenti si creano nell'account PayPal dell'associazione:
// - singolo:    link di pagamento da 20 euro
// - ricorrente: piano di abbonamento da 20 euro, una volta all'anno
// - donazione:  pulsante Donazione, importo libero
// Finche' un collegamento e' vuoto, il suo pulsante resta spento.
const PAGAMENTI = {
  quota: 20,
  singolo: '',
  ricorrente: '',
  donazione: ''
};

document.querySelectorAll('[data-quota]').forEach(e => { e.textContent = `${PAGAMENTI.quota} €`; });
document.querySelectorAll('[data-paga]').forEach(a => {
  const url = PAGAMENTI[a.dataset.paga];
  if (/^https:\/\/www\.paypal\.com\//.test(url)) {
    a.href = url;
    a.rel = 'noopener noreferrer';
    a.removeAttribute('aria-disabled');
  }
});
if (PAGAMENTI.singolo && PAGAMENTI.ricorrente && PAGAMENTI.donazione)
  document.querySelectorAll('.attesa').forEach(e => e.remove());
