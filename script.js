// Crear corazones flotantes
function createFloatingHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Generar corazones continuamente
setInterval(createFloatingHeart, 300);

// Animación de entrada para las tarjetas
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todas las tarjetas y elementos
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.reason-card, .gallery-item, .timeline-item');
    cards.forEach(card => {
        observer.observe(card);
    });
});

// Botón de amor interactivo
const loveButton = document.getElementById('loveButton');
const loveMessage = document.getElementById('loveMessage');
let clickCount = 0;

const messages = [
    "¡Yo también te amo! 💕",
    "¡Eres el amor de mi vida! ❤️",
    "¡No puedo esperar más momentos contigo! 💖",
    "¡Cada día te amo más! 💗",
    "¡Eres mi persona favorita! 💝",
    "¡Gracias por estos 6 meses maravillosos! 💘",
    "¡Por muchos más meses juntos! 💓",
    "¡Eres mi todo! 💕",
    "¡Te amo hasta el infinito! ✨❤️",
    "¡Nunca dejaré de amarte! 💖💖💖"
];

loveButton.addEventListener('click', function() {
    clickCount++;
    
    // Crear efecto de corazones al hacer click
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createClickHeart(event.clientX, event.clientY);
        }, i * 50);
    }
    
    // Mostrar mensaje
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    loveMessage.textContent = randomMessage;
    loveMessage.style.animation = 'none';
    setTimeout(() => {
        loveMessage.style.animation = 'fadeIn 0.5s ease-in';
    }, 10);
    
    // Efecto en el botón
    loveButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        loveButton.style.transform = 'scale(1)';
    }, 100);
});

// Crear corazones al hacer click en el botón
function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '10000';
    heart.style.animation = 'floatUpClick 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Animación para los corazones del click
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUpClick {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-200px) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

// Efecto hover en la galería con texto
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        const text = this.getAttribute('data-text');
        if (text) {
            const overlay = this.querySelector('.gallery-overlay');
            const textElement = document.createElement('p');
            textElement.textContent = text;
            textElement.style.color = 'white';
            textElement.style.fontSize = '1.2rem';
            textElement.style.marginTop = '20px';
            textElement.style.fontWeight = 'bold';
            overlay.appendChild(textElement);
        }
    });
    
    item.addEventListener('mouseleave', function() {
        const overlay = this.querySelector('.gallery-overlay');
        const textElement = overlay.querySelector('p');
        if (textElement) {
            textElement.remove();
        }
    });
});

// Efecto de escritura en el mensaje principal
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Animación de números del contador
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Efecto de brillo en las tarjetas al pasar el mouse
document.querySelectorAll('.reason-card, .timeline-content, .gallery-item').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.style.setProperty('--mouse-x', x + 'px');
        this.style.setProperty('--mouse-y', y + 'px');
    });
});

// Añadir confeti de corazones al cargar la página
window.addEventListener('load', function() {
    for (let i = 0; i < 20; i++) {
        setTimeout(createFloatingHeart, i * 100);
    }
});

console.log('❤️ ¡Felices 6 meses de amor! ❤️');