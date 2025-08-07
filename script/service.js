document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault(); // Остановить перезагрузку

  const form = e.target;
  const formData = new FormData(form);
  const responseDiv = document.getElementById('form-response');

  fetch('send.php', {
    method: 'POST',
    body: formData
  })
  .then(response => response.text())
  .then(result => {
    responseDiv.textContent = result;
    form.reset();
  })
  .catch(error => {
    responseDiv.textContent = 'Ошибка отправки. Попробуйте позже.';
    console.error('Ошибка:', error);
  });
});