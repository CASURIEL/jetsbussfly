// Configuración principal
import { initializeChat } from './chat.js';
import { setupCalculator } from './calculator.js';
import { setupModals } from './modals.js';

// URLs de n8n - ACTUALIZAR CON TUS URLS REALES
const N8N_CONFIG = {
    webhookURL: 'https://tu-instancia-n8n.app/webhook/bussjets-quote',
    trackingURL: 'https://tu-instancia-n8n.app/webhook/bussjets-tracking',
    chatURL: 'https://tu-instancia-n8n.app/webhook/bussjets-chat'
};

// Configuración de imágenes
const GALLERY_IMAGES = {
    'Learjet 55': [
        { src: '/img/AviónLearjet55.webp', caption: 'Learjet 55 - Exterior' },
        { src: '/img/avion_cuerpo_adentro.webp', caption: 'Cabina Ejecutiva' },
        // ... más imágenes
    ]
    // ... otros jets
};

// Inicialización del sitio
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar modales
    setupModals();
    
    // Inicializar calculadora
    setupCalculator();
    
    // Inicializar chat
    initializeChat();
    
    // Efectos hover en tarjetas
    setupHoverEffects();
    
    // Lazy loading para imágenes
    setupLazyLoad();
    
    // Formulario de cotización
    setupQuoteForm();
    
    console.log('BussJets - Sitio web inicializado correctamente');
});

// Funciones de utilidad
function setupHoverEffects() {
    document.querySelectorAll('.benefit-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
}

function setupLazyLoad() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img.lazy-load');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

function setupQuoteForm() {
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitQuoteForm(e);
        });
    }
}

// Submit del formulario
function submitQuoteForm(e) {
    const formData = Object.fromEntries(new FormData(e.target));
    
    // Simular envío a n8n
    fetch(N8N_CONFIG.webhookURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: formData })
    })
    .then(response => {
        if (response.ok) {
            closeQuoteModal();
            openConfirmModal();
        } else {
            throw new Error('Error al enviar el formulario');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Hubo un error al enviar su solicitud. Por favor intente nuevamente.');
    });
}

// Funciones de modales (simplificadas aquí, el resto en modals.js)
function openQuoteModal() {
    document.getElementById('quoteModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
    document.getElementById('quoteModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ... otras funciones de modales