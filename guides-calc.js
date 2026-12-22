const form = document.getElementById('calc');
const field = form.querySelector('output');
function compare() {
  if (!form.checkValidity()) { field.textContent = 'Enter two valid fares and pickup times.'; return; }
  const [a, t, b, u] = Array.from(form.querySelectorAll('input'), i => i.valueAsNumber);
  const cents = Math.round(a*100) - Math.round(b*100);
  const gap = Math.abs(t-u);
  const earlier = t<u?'A':'B', cheaper = cents<0?'A':'B';
  const diff = '$'+(Math.abs(cents)/100).toFixed(2);
  const time = gap+(gap===1?' minute':' minutes');
  if (!gap) field.textContent = cents ? 'Same pickup time. Ride '+cheaper+' costs '+diff+' less.' : 'Same fare and pickup time.';
  else if (!cents) field.textContent = 'Same fare. Ride '+earlier+' is '+time+' sooner.';
  else if (earlier===cheaper) field.textContent = 'Ride '+earlier+' is '+time+' sooner and '+diff+' cheaper.';
  else field.textContent = 'Ride '+earlier+' is '+time+' sooner for '+diff+' more. That’s $'+(Math.abs(cents)/(100*gap)).toFixed(2)+' per minute saved.';
}
form.addEventListener('input',compare);
form.addEventListener('submit',e=>e.preventDefault());
compare();
