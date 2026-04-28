


// const burger = document.getElementById('burger');
// const mobileMenu = document.getElementById('mobile-menu');

// burger.addEventListener('click', () => {
//     burger.classList.toggle('open');
//     mobileMenu.classList.toggle('active');
    
//     // Блокируем прокрутку сайта, когда меню открыто
//     document.body.classList.toggle('no-scroll');
// });

// // Закрываем меню при клике на ссылку
// const links = document.querySelectorAll('.list_li');
// links.forEach(link => {
//     link.addEventListener('click', () => {
//         burger.classList.remove('open');
//         mobileMenu.classList.remove('active');
//     });
// });

const burger = document.getElementById('burger');
const menu = document.querySelector('.right_header');

burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('active');
    // Запрещаем скролл сайта при открытом меню
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : 'visible';
});

