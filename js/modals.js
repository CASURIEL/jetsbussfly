export function setupModals() {
    // Botones del hero
    document.getElementById('quoteHeroBtn')?.addEventListener('click', openQuoteModal);
    document.getElementById('fleetBtn')?.addEventListener('click', () => {
        document.getElementById('flota').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Botones de navegación
    document.getElementById('quoteBtn')?.addEventListener('click', openQuoteModal);
    
    // Botones de contacto
    document.getElementById('chatBtn')?.addEventListener('click', openChatModal);
    document.getElementById('whatsappBtn')?.addEventListener('click', openWhatsApp);
    document.getElementById('contactBtn')?.addEventListener('click', openContactModal);
    document.getElementById('calcBtn')?.addEventListener('click', openCalculatorModal);
    document.getElementById('trackBtn')?.addEventListener('click', openTrackingModal);
    
    // Cerrar modales con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeAllModals();
    });
    
    // Cerrar al hacer clic fuera
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeAllModals();
        });
    });
    
    // Cerrar con botones de close
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
}

export function openQuoteModal() {
    document.getElementById('quoteModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

export function closeQuoteModal() {
    document.getElementById('quoteModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ... otras funciones de modales