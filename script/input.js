 const phoneInput = document.getElementById('phone');
  const phoneError = document.getElementById('phone-error');
  const form = document.getElementById('contact-form');
  const responseDiv = document.getElementById('form-response');

  phoneInput.addEventListener('input', () => {
    const val = phoneInput.value.replace(/\D/g, ''); // только цифры

    if (val.length === 0) {
      phoneError.textContent = ''; // пусто, если ничего не введено
      phoneInput.style.borderColor = '';
      return;
    }

    if (val[0] !== '7') {
      phoneError.textContent = 'Номер должен начинаться с 7';
      phoneInput.style.borderColor = 'red';
    } else if (val.length > 11) {
      phoneError.textContent = 'Номер не должен быть длиннее 11 цифр';
      phoneInput.style.borderColor = 'red';
    } else if (val.length < 11) {
      phoneError.textContent = 'Номер должен содержать 11 цифр';
      phoneInput.style.borderColor = 'orange';
    } else {
      phoneError.textContent = '';
      phoneInput.style.borderColor = 'green';
    }
  });

  form.addEventListener('submit', function(event) {
    const val = phoneInput.value.replace(/\D/g, '');
    if (val.length !== 11 || val[0] !== '7') {
      event.preventDefault();
      phoneError.textContent = 'Пожалуйста, введите корректный номер телефона из 11 цифр, начинающийся с 7.';
      phoneInput.style.borderColor = 'red';
      responseDiv.textContent = '';
    } else {
      responseDiv.style.color = 'green';
      responseDiv.textContent = 'Форма успешно отправлена!';
      phoneError.textContent = '';
      phoneInput.style.borderColor = '';
    }
  });