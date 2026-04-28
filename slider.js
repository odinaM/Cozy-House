const container = document.querySelector('.container_card');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let currentPage = 0;
const step = (270 + 90) * 3; 

const totalCards = document.querySelectorAll('.card').length;
const totalPages = Math.ceil(totalCards / 3);

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updateSlider();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        updateSlider();
    }
});

function updateSlider() {
    container.style.transform = `translateX(-${currentPage * step}px)`;
    updateButtonsState();
}

function updateButtonsState() {
    //кнопка полупрозрачная, если листать нельзя
    prevBtn.style.opacity = (currentPage === 0) ? '0.5' : '1';
    prevBtn.style.pointerEvents = (currentPage === 0) ? 'none' : 'auto';

    nextBtn.style.opacity = (currentPage >= totalPages - 1) ? '0.5' : '1';
    nextBtn.style.pointerEvents = (currentPage >= totalPages - 1) ? 'none' : 'auto';
}
//инициализация кнопок при загрузке
updateButtonsState();

