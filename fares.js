// The sample is static HTML until the sort controls are ready. No provider requests.
const controls = document.querySelector('.sort');
const table = document.querySelector('.demo table');
const body = table.tBodies[0];
const rides = Array.from(body.rows, row => ({
  row,
  wait: parseInt(row.cells[1].textContent, 10),
  fare: Number(row.cells[2].textContent.slice(1))
}));

controls.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice || choice.getAttribute('aria-pressed') === 'true') return;

  const order = choice.dataset.order;
  for (const button of controls.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  rides.sort((a, b) => a[order] - b[order]);
  table.dataset.order = order;
  body.replaceChildren(...rides.map(ride => ride.row));
  const [provider, wait, fare] = rides[0].row.cells;
  document.querySelector('.demo [role="status"]').textContent =
    `${choice.textContent} is ${provider.textContent}, ${wait.textContent}, ${fare.textContent}.`;
});
controls.hidden = false;
