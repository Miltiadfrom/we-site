document.addEventListener('DOMContentLoaded', function() {
    // Плавная прокрутка до формы при нажатии на кнопку в header
    const applyButton = document.querySelector('.hello__link');
    const applyFormSection = document.querySelector('.apply');
    
    if (applyButton && applyFormSection) {
        applyButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Плавная прокрутка до секции с формой
            applyFormSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Фокус на первом поле формы после прокрутки
            setTimeout(() => {
                const firstNameInput = document.querySelector('.apply__form-input textarea');
                if (firstNameInput) {
                    firstNameInput.focus();
                }
            }, 500);
        });
    }

    // Валидация и отправка формы
    const contactForm = document.querySelector('.apply__form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем значения полей
            const nameInput = document.querySelector('input[placeholder="Ваше имя"]');
            const emailInput = document.querySelector('input[placeholder="Ваш мэйл"]');
            const messageInput = document.querySelector('textarea[placeholder="Как мы можем помочь? "]');
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            
            // Сбрасываем предыдущие ошибки
            clearFieldErrors();
            
            let isValid = true;
            
            // Валидация имени
            if (name === '') {
                showFieldError(nameInput, 'Пожалуйста, введите ваше имя');
                isValid = false;
            }
            
            // Валидация email
            if (email === '') {
                showFieldError(emailInput, 'Пожалуйста, введите ваш email');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showFieldError(emailInput, 'Пожалуйста, введите корректный email');
                isValid = false;
            }
            
            // Валидация сообщения
            if (message === '') {
                showFieldError(messageInput, 'Пожалуйста, опишите, как мы можем вам помочь');
                isValid = false;
            }
            
            if (!isValid) {
                // Если есть ошибки, прокручиваем к первой ошибке
                const firstError = document.querySelector('.field-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Если все поля заполнены корректно - отправляем форму
            submitForm(name, email, message);
        });
    }
    
    // Функция для показа ошибки поля
    function showFieldError(field, message) {
        // Удаляем предыдущую ошибку для этого поля
        const existingError = field.previousElementSibling;
        if (existingError && existingError.classList.contains('field-error')) {
            existingError.remove();
        }
        
        // Создаем элемент ошибки
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.color = '#dc3545';
        errorElement.style.fontSize = '0.875rem';
        errorElement.style.marginBottom = '4px'; // Отступ снизу от ошибки
        errorElement.style.fontWeight = '500';
        errorElement.textContent = message;
        
        // Вставляем ошибку ПЕРЕД полем
        field.parentNode.insertBefore(errorElement, field);
        
        // Добавляем стиль ошибки полю
        field.style.borderColor = '#dc3545';
    }
    
    // Функция для очистки всех ошибок полей
    function clearFieldErrors() {
        const errorElements = document.querySelectorAll('.field-error');
        errorElements.forEach(el => el.remove());
        
        const fields = document.querySelectorAll('.apply__form-input');
        fields.forEach(field => {
            field.style.borderColor = '';
        });
    }
    
    // Функция валидации email
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Функция отправки формы
    function submitForm(name, email, message) {
        // Показываем сообщение об успехе
        const successElement = document.createElement('div');
        successElement.className = 'form-success';
        successElement.style.color = '#28a745';
        successElement.style.textAlign = 'center';
        successElement.style.margin = '15px 0';
        successElement.style.padding = '10px';
        successElement.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
        successElement.style.borderRadius = '4px';
        successElement.textContent = 'Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.';
        
        // Вставляем сообщение перед кнопкой
        const submitButton = document.querySelector('.adder');
        if (submitButton) {
            submitButton.parentNode.insertBefore(successElement, submitButton);
            
            // Автоматически удаляем сообщение через 5 секунд
            setTimeout(() => {
                successElement.remove();
            }, 5000);
        }
        
        // Очищаем форму
        document.querySelector('.apply__form').reset();
        clearFieldErrors();
    }
});