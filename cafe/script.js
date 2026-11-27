(function () {
  var cart = {};
  var order = document.getElementById('order');
  var list = document.getElementById('orderList');
  var empty = document.getElementById('orderEmpty');
  var totalEl = document.getElementById('orderTotal');
  var badge = document.getElementById('orderBadge');
  function render() {
    list.innerHTML = '';
    var total = 0, count = 0;
    Object.keys(cart).forEach(function (name) {
      var it = cart[name];
      total += it.price * it.qty; count += it.qty;
      var li = document.createElement('li');
      var a = document.createElement('span'); a.textContent = name + ' × ' + it.qty;
      var b = document.createElement('span'); b.textContent = (it.price * it.qty) + ' ج';
      li.appendChild(a); li.appendChild(b); list.appendChild(li);
    });
    empty.style.display = count ? 'none' : 'block';
    totalEl.textContent = total;
    badge.textContent = count;
  }
  document.querySelectorAll('.item').forEach(function (el) {
    el.style.cursor = 'pointer';
    el.addEventListener('click', function () {
      var h = el.querySelector('h3'), p = el.querySelector('p');
      if (!h || !p) return;
      var name = h.textContent.trim();
      var price = parseInt(p.textContent.replace(/[^0-9]/g, ''), 10) || 0;
      if (!cart[name]) cart[name] = { price: price, qty: 0 };
      cart[name].qty++;
      render();
      order.classList.add('pulse');
      setTimeout(function () { order.classList.remove('pulse'); }, 250);
    });
  });
  document.getElementById('orderReset').addEventListener('click', function () { cart = {}; render(); });
  document.getElementById('orderToggle').addEventListener('click', function () { order.classList.toggle('closed'); });
  render();
})();