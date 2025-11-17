
// IMAGES DU PORTFOLIO

const imagesData = [
    { src: './assets/img/p1.jpg', title: 'paysage nuage' },
    { src: './assets/img/p2.jpg', title: 'grain de café' },
    { src: './assets/img/p3.jpg', title: 'ours brun' },
    { src: './assets/img/p4.jpg', title: 'lac' },
    { src: './assets/img/p5.jpg', title: 'paysage brumeux' },
    { src: './assets/img/p6.jpg', title: 'machine à écrire' },
    { src: './assets/img/p7.jpg', title: 'cabine de vieux train' },
    { src: './assets/img/p8.jpg', title: 'paysage lac et montagne' },
];


// GENERATION DES VIGNETTES

const portfolioGrid = document.getElementById('portfolioGrid');
const submenuGrid = document.getElementById('submenuGrid');

imagesData.forEach((imgData, index) => {

    // --- Grille principale ---
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    item.innerHTML = `<img src="${imgData.src}" alt="${imgData.title}">`;
    item.addEventListener('click', () => openModal(index));
    portfolioGrid.appendChild(item);

    // --- Sous-menu ---
    const submenuItem = document.createElement('div');
    submenuItem.className = 'submenu-item';
    submenuItem.innerHTML = `<img src="${imgData.src}" alt="${imgData.title}">`;
    submenuItem.addEventListener('click', () => {
        openModal(index);
        closeSubmenu();
    });
    submenuGrid.appendChild(submenuItem);
});


// SOUS-MENU PORTFOLIO
const portfolioBtn = document.getElementById('portfolio-btn');
const portfolioSubmenu = document.getElementById('portfolio-submenu');

portfolioBtn.addEventListener('click', () => {
    portfolioSubmenu.classList.toggle('active');
});

function closeSubmenu() {
    portfolioSubmenu.classList.remove('active');
}

// Fermer menu si clic ailleurs
document.addEventListener('click', (e) => {
    if (!portfolioBtn.contains(e.target) && !portfolioSubmenu.contains(e.target)) {
        closeSubmenu();
    }
});



// MODALE + SLIDER

const modal = document.querySelector('.modal');
const modalImage = document.querySelector('.modal-image');
const modalText = document.querySelector('.modal-text');
const modalClose = document.querySelector('.modal-close');
const modalPrev = document.querySelector('.modal-prev');
const modalNext = document.querySelector('.modal-next');

let currentIndex = 0;

function openModal(index) {
    currentIndex = index;
    updateModal();
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

function updateModal() {
    modalImage.src = imagesData[currentIndex].src;
    modalText.textContent = imagesData[currentIndex].title.toUpperCase();
}

// Bouton fermeture
modalClose.addEventListener('click', closeModal);

// Navigation slider
modalPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + imagesData.length) % imagesData.length;
    updateModal();
});
modalNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % imagesData.length;
    updateModal();
});

// Clic extérieur = fermer modal
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Navigation clavier
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') modalPrev.click();
    if (e.key === 'ArrowRight') modalNext.click();
});


//  EFFET PARALLAX

let ticking = false;

function updateParallax() {
    const scrollY = window.pageYOffset;

    document.querySelectorAll(
        '.parallax-bg, .about-parallax, .portfolio-header-bg, .contact-header-bg'
    ).forEach(el => {
        const speed = 0.4;
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
});



// SMOOTH SCROLL (liens internes)

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));

        if (!target) return;

        e.preventDefault();

        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});


// 7. FORMULAIRE

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message envoyé !');
    });
}
