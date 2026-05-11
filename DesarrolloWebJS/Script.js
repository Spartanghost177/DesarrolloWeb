document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 JS Lab cargado correctamente.");
    
    const cards = document.querySelectorAll('.exercise-card');
    
    // Animación de entrada escalonada
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Efecto visual en el botón al hacer click
    const downloadBtns = document.querySelectorAll('.btn-download');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Un log sutil para confirmar la acción
            const fileName = btn.getAttribute('href');
            console.log(`📥 Iniciando descarga: ${fileName}`);
        });
    });
});