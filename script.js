// Open and close the navbar menu on phones
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
});

// Close the menu after choosing a link
navLinks.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
        setMenu(false);
    }
});
