const burger = document.querySelector('.burger-wrap');
const wrapMenu = document.querySelector('.wrap-menu');
const modalEndCloseX = document.querySelector('#modal-end-close');
const modalWrapper = document.querySelector('.modal-wrapper');
const modalEndBtn = document.getElementById('modal-end-btn');

const openQuestion = document.getElementById('open-question');
const modalQuestion = document.querySelector('.modal-question');
const modalQuestionClose = document.getElementById('modal-question-close');
const questionName = document.getElementById('question-name');
const questionPhone = document.getElementById('question-phone');
const btnQuestion = document.getElementById('btn-form-question');

const modalPartner = document.querySelector('.modal-partner');
const openPartner = document.getElementById('open-partner');
const modalPartnerClose = document.getElementById('modal-partner-close');
const btnPartner = document.getElementById('btn-form-partner');
const partnerName = document.getElementById('partner-name');
const partnerPhone = document.getElementById('partner-phone');

// кпонки при нажатии на которые закрываются модальные окна
const modalCloseArray = [modalEndCloseX, modalEndBtn, modalQuestionClose, modalPartnerClose];
const modalBtnCloseArray = [btnQuestion, btnPartner];

burger.addEventListener('click', () => {
    burger.classList.toggle('close');
    wrapMenu.classList.toggle('visible');
})


maskPhone('.form-phone');

// Функция для проверки валидности всей формы
function checkFormValidity(name, phone, btn) {
    let isValid = true;
    const fields = [name, phone]

    fields.forEach(field => {
        if (field.value.trim() === '' || (field.class === 'form-phone' && field.value.length < 18)) {
            isValid = false;
        }
    });

    btn.disabled = !isValid;
}

//Функция открытия модального окна
function openModal(popUp) {
    modalWrapper.classList.add('open');
    popUp.classList.add('modal-window-open');
}

// Функция закрытия модального окна
function modalClose() {
    const modal = document.querySelector('.modal-window-open');
    modal.classList.remove('modal-window-open');
    // modalWrapper.classList.remove('open');
    if (!modal.classList.contains('modal-end')) {
        const btnForm = modal.querySelector('.btn-form');
        btnForm.disabled = true;
        fieldsForm = modal.querySelectorAll('.form-item');
        fieldsForm.forEach(elem => {
            elem.value = '';
        })
        if (modal.classList.contains('modal-partner')) {
            const checkboxItems = modal.querySelectorAll('.form-checkbox-item');
            checkboxItems.forEach(elem => {
                elem.checked = false;
            })

        }
    }
}

//нажатие на одну из кнопок закрытия модального окна
modalCloseArray.forEach(elem => {
    elem.addEventListener("click", () => {
        modalClose();
        modalWrapper.classList.remove('open');
    });
});

//нажатие на одну из окнопок отправки данных модального окна
modalBtnCloseArray.forEach(elem => {
    elem.addEventListener('click', () => {
        modalClose();
        const modalEnd = document.querySelector('.modal-end');
        modalEnd.classList.add('modal-window-open');
    })
})

// нажатие на облать вокруг модального окна для его закрытия
modalWrapper.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-wrapper')) {
        modalClose();
        modalWrapper.classList.remove('open');
    }
});

// открыть форму "задать вопрос"
openQuestion.addEventListener('click', () => {
    openModal(modalQuestion);
});
//Изменение полей форма "Задать вопрос"
questionName.addEventListener('input', function () {
    // Проверяем, заполнено ли поле
    if (questionName.value.trim() === '') {
        questionName.classList.add('error');
        btnQuestion.disabled = true;
    } else {
        questionName.classList.remove('error');
        checkFormValidity(questionName, questionPhone, btnQuestion);
    }
});
questionPhone.addEventListener('input', function () {
    // Проверяем, заполнено ли поле и соответствует ли оно условиям
    if (questionPhone.value.trim() === '' || questionPhone.value.length < 18) {
        questionPhone.classList.add('error');
        btnQuestion.disabled = true;
    } else {
        questionPhone.classList.remove('error');
        checkFormValidity(questionName, questionPhone, btnQuestion);
    }
});

// Открыть форму партнерстава
openPartner.addEventListener('click', () => {
    openModal(modalPartner);
});
//Изменение полей формы партнерства
partnerName.addEventListener('input', function () {
    // Проверяем, заполнено ли поле
    if (partnerName.value.trim() === '') {
        partnerName.classList.add('error');
        btnPartner.disabled = true;
    } else {
        partnerName.classList.remove('error');
        checkFormValidity(partnerName, partnerPhone, btnPartner);
    }
});
partnerPhone.addEventListener('input', function () {
    // Проверяем, заполнено ли поле и соответствует ли оно условиям
    if (partnerPhone.value.trim() === '' || partnerPhone.value.length < 18) {
        partnerPhone.classList.add('error');
        btnPartner.disabled = true;
    } else {
        partnerPhone.classList.remove('error');
        checkFormValidity(partnerName, partnerPhone, btnPartner);
    }
});