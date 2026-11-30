// Project filter buttons
document.querySelectorAll('.filters button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var f = btn.dataset.filter;
    document.querySelectorAll('.filters button').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('.proj').forEach(function (card) {
      card.hidden = !(f === 'all' || card.dataset.theme === f);
    });
  });
});
