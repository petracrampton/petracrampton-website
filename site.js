/* Builds the email address in the browser, so spam bots reading the HTML don't find it. */
(function () {
  var a = ['petra', 'petracrampton.com'].join('@');
  document.querySelectorAll('a.js-mail').forEach(function (el) { el.href = 'mailto:' + a; });
  document.querySelectorAll('.js-mail-text').forEach(function (el) { el.textContent = a; });
})();

/* "Read more" on phones: text marked .more inside a [data-more] block is folded away
   until the reader asks for it. On bigger screens everything shows and no button appears. */
(function () {
  document.documentElement.classList.add('js');
  var n = 0;
  document.querySelectorAll('[data-more]').forEach(function (box) {
    var parts = box.querySelectorAll('.more');
    if (!parts.length) return;
    var label = box.getAttribute('data-more') || 'Read more';
    var id = 'more-' + (++n);
    parts[0].id = id;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'more-btn';
    btn.textContent = label;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    var last = parts[parts.length - 1];
    last.parentNode.insertBefore(btn, last.nextSibling);
    btn.addEventListener('click', function () {
      var open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Show less' : label;
      // if the opened text sits above the button, take the reader to where it starts
      var first = parts[0];
      if (first.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING && first.offsetParent !== null) {
        var r = first.getBoundingClientRect();
        if (r.top < 0) window.scrollBy({ top: r.top - 90, behavior: 'smooth' });
      }
      if (!open) {
        var b = box.getBoundingClientRect();
        if (b.top < 0) window.scrollBy({ top: b.top - 90, behavior: 'smooth' });
      }
    });
  });
})();
