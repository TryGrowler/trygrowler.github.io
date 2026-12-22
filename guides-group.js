function compareGroup([xl, n, first, second]) {
  const cents = x => Math.round(x * 100);
  const money = x => '$' + (x / 100).toFixed(2);
  const one = cents(xl), two = cents(first) + cents(second);
  function shares(total) {
    const each = Math.floor(total / n), extra = total % n;
    if (n === 1) return money(total);
    if (!extra) return money(each) + ' each';
    return (n - extra) + ' × ' + money(each) + ' and ' + extra + ' × ' + money(each + 1);
  }
  const verdict = one === two ? 'Same total for both options.' :
    (one < two ? 'One XL costs ' : 'Two cars cost ') + money(Math.abs(one - two)) + ' less.';
  return [verdict, 'XL at ' + money(one) + ' — ' + shares(one), 'Two cars at ' + money(two) + ' — ' + shares(two)];
}
if (typeof document !== 'undefined') {
  const groupForm = document.getElementById('group');
  function updateGroup() {
    const result = groupForm.checkValidity()
      ? compareGroup(Array.from(groupForm.querySelectorAll('input'), input => input.valueAsNumber))
      : ['Enter three nonnegative fares and 1 to 6 whole riders.'];
    const output = groupForm.querySelector('output');
    output.replaceChildren(...result.map(text => {
      const line = document.createElement('span');
      line.style.display = 'block';
      line.textContent = text;
      return line;
    }));
  }
  groupForm.addEventListener('input', updateGroup);
  groupForm.addEventListener('submit', event => event.preventDefault());
  updateGroup();
}
if (typeof module !== 'undefined') module.exports = compareGroup;
