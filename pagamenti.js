// UNICO PUNTO DA COMPILARE per quota e pagamenti.
// I collegamenti si creano nell'account Stripe dell'associazione (Payment Links);
// gli incassi arrivano sul conto Credit Agricole.
// - singolo:    link di pagamento da 20 euro
// - ricorrente: link di pagamento da 20 euro, ricorrente ogni anno
// - donazione:  link di pagamento con importo scelto da chi dona
// - gestione:   link del portale clienti, per disdire il rinnovo
// - iban:       IBAN attuale del conto, controllato sull'estratto conto
// I riquadri della carta restano nascosti finche' non ci sono singolo, ricorrente e gestione.
// Quando li inserite, riattivate in privacy.html il paragrafo su Stripe.
// I riquadri "non ancora aperte" (classe attesa) si tolgono a mano quando aprite le iscrizioni.
const PAGAMENTI = {
  quota: 20,
  singolo: '',
  ricorrente: '',
  donazione: '',
  gestione: '',
  iban: ''
};

document.querySelectorAll('[data-quota]').forEach(e => { e.textContent = `${PAGAMENTI.quota} €`; });
document.querySelectorAll('[data-paga]').forEach(a => {
  if (/^https:\/\/(buy|donate|billing)\.stripe\.com\//.test(PAGAMENTI[a.dataset.paga])) {
    a.href = PAGAMENTI[a.dataset.paga];
    a.rel = 'noopener noreferrer';
    a.removeAttribute('aria-disabled');
  }
});
if (PAGAMENTI.iban) document.querySelectorAll('[data-iban]').forEach(e => {
  e.textContent = PAGAMENTI.iban.replace(/\s/g, '').replace(/(.{4})(?=.)/g, '$1 ');
});
if (PAGAMENTI.singolo && PAGAMENTI.ricorrente && PAGAMENTI.gestione)
  document.querySelectorAll('[data-carta]').forEach(e => { e.hidden = false; });
