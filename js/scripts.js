/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '-80px 0px -40%', // доработка: не считать полоску под меню
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // ---------- Мои доработки ----------

    // Форма обратной связи: проверка полей и письмо через почтовую программу
    const form = document.getElementById('contactForm');
    if (form) {
        const fields = {
            name: document.getElementById('fName'),
            email: document.getElementById('fEmail'),
            message: document.getElementById('fMessage'),
        };
        const status = document.getElementById('formStatus');

        const showError = (input, text) => {
            input.closest('.field').classList.toggle('is-invalid', Boolean(text));
            input.setAttribute('aria-invalid', text ? 'true' : 'false');
            document.getElementById(input.id + 'Error').textContent = text;
        };

        const checkEmail = value => {
            if (!value) return 'Напишите email';
            if (!value.includes('@')) return 'В адресе нет знака @';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Проверьте адрес, пример: name@mail.ru';
            return '';
        };

        // Ошибка у email исчезает, как только адрес исправлен
        fields.email.addEventListener('input', () => {
            if (fields.email.closest('.field').classList.contains('is-invalid')) {
                showError(fields.email, checkEmail(fields.email.value.trim()));
            }
        });

        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = fields.name.value.trim();
            const email = fields.email.value.trim();
            const message = fields.message.value.trim();

            showError(fields.name, name ? '' : 'Напишите имя');
            showError(fields.email, checkEmail(email));
            showError(fields.message, message ? '' : 'Напишите сообщение');

            const firstBad = form.querySelector('.is-invalid input, .is-invalid textarea');
            if (firstBad) {
                status.textContent = '';
                status.classList.remove('is-ok');
                firstBad.focus();
                return;
            }

            // У сайта нет своего сервера, поэтому письмо собирается и открывается в почте
            const subject = encodeURIComponent('Сообщение с сайта от ' + name);
            const body = encodeURIComponent(message + '\n\n' + name + ', ' + email);
            window.location.href = 'mailto:s3368406@gmail.com?subject=' + subject + '&body=' + body;
            status.textContent = 'Спасибо, ' + name + '! Сейчас откроется почта с готовым письмом — останется нажать «Отправить».';
            status.classList.add('is-ok');
            form.reset();
        });
    }

    // Просмотр работы крупно
    const lightbox = document.getElementById('lightbox');
    if (lightbox && typeof lightbox.showModal === 'function') {
        const bigImage = lightbox.querySelector('img');
        const caption = lightbox.querySelector('.lightbox-caption');
        document.querySelectorAll('.work-open').forEach(button => {
            const preview = button.querySelector('img');
            button.setAttribute('aria-label', 'Открыть крупно: ' + preview.alt);
            button.addEventListener('click', () => {
                bigImage.src = button.dataset.full;
                bigImage.alt = preview.alt;
                caption.textContent = button.closest('.work').querySelector('.work-title').textContent;
                lightbox.showModal();
            });
        });
        lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
        // Клик по тёмному фону вокруг картинки тоже закрывает
        lightbox.addEventListener('click', event => {
            if (event.target === lightbox) lightbox.close();
        });
    }

});
