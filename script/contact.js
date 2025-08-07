document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault(); // Отключаем стандартное поведение

  const form = e.target;
  const formData = new FormData(form);

  fetch('send.php', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      document.getElementById('form-response').textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
      form.reset();
    } else {
      document.getElementById('form-response').textContent = 'Произошла ошибка. Попробуйте ещё раз.';
    }
  })
  .catch(error => {
    document.getElementById('form-response').textContent = 'Произошла ошибка. Попробуйте ещё раз.';
  });
});