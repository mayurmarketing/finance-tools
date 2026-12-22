/* Shared helpers for the topic calculators. */
(function () {
  var FT = window.FT = {};

  FT.raw = function (id) {
    var e = document.getElementById(id);
    if (!e) return 0;
    var v = parseFloat(e.value);
    return isFinite(v) ? v : 0;
  };
  FT.num = function (id) {
    var v = FT.raw(id);
    return v > 0 ? v : 0;
  };

  FT.inr = function (n) {
    if (n === null || n === undefined || !isFinite(n)) return '\u2014';
    var neg = n < 0;
    var s = '\u20B9' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(Math.abs(n)));
    s = neg ? '\u2212' + s : s;
    return '<span class="nb">' + s + '</span>';
  };
  FT.inr1 = function (n) {
    if (n === null || n === undefined || !isFinite(n)) return '\u2014';
    var neg = n < 0;
    var r = Math.round(Math.abs(n) * 10) / 10;
    var s = '\u20B9' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(r);
    s = neg ? '\u2212' + s : s;
    return '<span class="nb">' + s + '</span>';
  };
  FT.lakh = function (n) {
    if (!isFinite(n)) return '\u2014';
    var neg = n < 0;
    n = Math.abs(n);
    var l = n / 100000;
    var s = Math.abs(l) >= 100 ? l.toFixed(1) : l.toFixed(2);
    s = s.replace(/\.?0+$/, '');
    return '<span class="nb">' + (neg ? '\u2212' : '') + '\u20B9' + s + 'L</span>';
  };
  FT.pct = function (n, d) {
    if (!isFinite(n)) return '\u2014';
    return (n * 100).toFixed(d === undefined ? 1 : d) + '%';
  };
  FT.x = function (n) {
    if (!isFinite(n)) return '\u2014';
    return n.toFixed(2) + '\u00D7';
  };

  FT.cards = function (id, items) {
    var host = document.getElementById(id);
    if (!host) return;
    host.innerHTML = items.map(function (it) {
      return '<div class="res-card' + (it.key ? ' key' : '') + '">' +
        '<div class="k">' + it.k + '</div>' +
        '<div class="v">' + it.v + '</div>' +
        '<div class="s">' + (it.s || '&nbsp;') + '</div></div>';
    }).join('');
  };

  FT.table = function (id, head, rows, cls) {
    var host = document.getElementById(id);
    if (!host) return;
    var h = '<table class="calc-table ' + (cls || '') + '"><thead><tr>' +
      head.map(function (c, i) {
        return '<th' + (i > 0 ? ' class="num"' : '') + '>' + c + '</th>';
      }).join('') + '</tr></thead><tbody>';
    h += rows.map(function (r) {
      return '<tr>' + r.map(function (c, i) {
        if (c && typeof c === 'object') {
          return '<td class="' + (c.cls || (i > 0 ? 'num' : '')) + '">' + c.t + '</td>';
        }
        return '<td' + (i > 0 ? ' class="num"' : '') + '>' + c + '</td>';
      }).join('') + '</tr>';
    }).join('');
    host.innerHTML = h + '</tbody></table>';
  };

  FT.verdict = function (html) {
    var v = document.getElementById('verdict');
    if (v) v.innerHTML = html;
  };

  FT.warn = function (list) {
    var w = document.getElementById('warn');
    if (!w) return;
    list = (list || []).filter(Boolean);
    if (!list.length) { w.hidden = true; w.innerHTML = ''; return; }
    w.hidden = false;
    w.innerHTML = list.join('<br>');
  };

  FT.mount = function (ids, fn) {
    ids.forEach(function (id) {
      var e = document.getElementById(id);
      if (e) e.addEventListener('input', fn);
    });
    fn();
  };

  FT.fill = function (obj) {
    Object.keys(obj).forEach(function (k) {
      var e = document.getElementById(k);
      if (e) e.value = obj[k] === null || obj[k] === undefined ? '' : obj[k];
    });
  };

  FT.bindExamples = function (map, fn) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-load]'), function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-load');
        if (map[key]) { FT.fill(map[key]); fn(); }
        var calc = document.getElementById('calculator');
        if (calc && calc.scrollIntoView) calc.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };
})();
