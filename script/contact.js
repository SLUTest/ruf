const contactName = document.getElementById('contact-name');
const contactPhone = document.getElementById('contact-phone');
const submitButton = document.querySelector('.btn-form-contact');

// Добавляем обработчик события на изменение полей
contactName.addEventListener('input', function () {
    // Проверяем, заполнено ли поле
    if (contactName.value.trim() === '') {
        contactName.classList.add('error');
        submitButton.disabled = true;
    } else {
        contactName.classList.remove('error');
        checkFormValidity(contactName, contactPhone, submitButton);
    }
});

contactPhone.addEventListener('input', function () {
    // Проверяем, заполнено ли поле и соответствует ли оно условиям
    if (contactPhone.value.trim() === '' || contactPhone.value.length < 18) {
        contactPhone.classList.add('error');
        submitButton.disabled = true;
    } else {
        contactPhone.classList.remove('error');
        checkFormValidity(contactName, contactPhone, submitButton);
    }
});

// Нажатие на кнопку отправки данных
submitButton.addEventListener('click', (event) => {
    event.preventDefault();
    const modalEnd = document.querySelector('.modal-end');
    const formItem = document.querySelectorAll('.form-item');

    openModal(modalEnd);

    submitButton.disabled = true;

    //очищаем поля формы
    formItem.forEach(elem => {
        elem.value = "";
    })
})
