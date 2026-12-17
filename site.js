/* Builds the email address in the browser, so spam bots reading the HTML don't find it. */
(function () {
  var a = ['petra', 'petracrampton.com'].join('@');
  document.querySelectorAll('a.js-mail').forEach(function (el) { el.href = 'mailto:' + a; });
  document.querySelectorAll('.js-mail-text').forEach(function (el) { el.textContent = a; });
})();
