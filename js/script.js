// Тема: беремо збережену або системну, ставимо до відображення сторінки
(function () {
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) {}
  if (!theme) {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    theme = dark ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();

document.addEventListener('DOMContentLoaded', function () {
  // Перемикач теми
  var btn = document.getElementById('theme-toggle');
  function updateLabel() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? 'Світла тема' : 'Темна тема';
  }
  if (btn) {
    updateLabel();
    btn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      updateLabel();
    });
  }

  // Форма коментаря: показуємо відповідь на сторінці (дані нікуди не надсилаються)
  var form = document.getElementById('comment');
  var status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.elements['author'].value.trim();
      status.textContent = 'Дякую, ' + name + '! Це навчальна форма, дані нікуди не надсилаються. Щоб зв’язатися зі мною, напишіть у Telegram.';
      form.reset();
    });
  }
});
