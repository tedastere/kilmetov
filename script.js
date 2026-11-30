// Находим кнопку по её id
const button = document.getElementById('myButton');

// Вешаем обработчик клика
button.addEventListener('click', function () {
    // Меняем текст кнопки
    button.textContent = 'изи пизи 🎉';

    // Меняем цвет фона страницы на случайный
    const colors = ['#ffeaa7', '#fab1a0', '#74b9ff', '#a29bfe', '#55efc4'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    // Меняем именно backgroundColor, а не background
    document.body.style.backgroundColor = randomColor;

    // На всякий случай выведем цвет в консоль — чтобы видеть, что код сработал
    console.log('Новый цвет:', randomColor);
});