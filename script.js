const burgerMenu = document.getElementById('burger-menu');
const closeMenu = document.getElementById('close-menu');
const aside = document.getElementById('aside');

function toggleAside() {
	aside.classList.toggle('opened');
}

burgerMenu.addEventListener('click', toggleAside);
closeMenu.addEventListener('click', toggleAside);
