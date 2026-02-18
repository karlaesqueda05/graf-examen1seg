// Obtener imagen
const image = document.getElementById('image');

// Botones
const xsmallBtn = document.getElementById('xsmallBtn');
const smallBtn = document.getElementById('smallBtn');
const mediumBtn = document.getElementById('mediumBtn');
const largeBtn = document.getElementById('largeBtn');
const xlargeBtn = document.getElementById('xlargeBtn');

// Cambios de tamaño

xsmallBtn.addEventListener('click', () => {
    image.style.width = '80px';
    image.style.height = '80px';
});

smallBtn.addEventListener('click', () => {
    image.style.width = '150px';
    image.style.height = '150px';
});

mediumBtn.addEventListener('click', () => {
    image.style.width = '300px';
    image.style.height = '300px';
});

largeBtn.addEventListener('click', () => {
    image.style.width = '450px';
    image.style.height = '450px';
});

xlargeBtn.addEventListener('click', () => {
    image.style.width = '600px';
    image.style.height = '600px';
});
