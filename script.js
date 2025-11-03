document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todos los botones que tienen una URL para evitar DRY
    const projectButtons = document.querySelectorAll('button[data-url]');
    const container = document.querySelector('.portal-container');

    projectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetUrl = button.getAttribute('data-url');
            
            // 1. Deshabilitar los botones para evitar clics múltiples
            projectButtons.forEach(btn => btn.disabled = true);

            // 2. Aplicar la clase 'exiting' al contenedor para la animación CSS
            container.classList.add('exiting');
            
            // Opcional: Cambiar el color de fondo del body para un efecto más dramático
            document.body.style.backgroundColor = 'black'; 

            // 3. Esperar a que la animación CSS termine (0.5 segundos)
            setTimeout(() => {
                // 4. Redirigir al proyecto
                window.open(targetUrl, '_blank'); // Abre en una nueva pestaña
                
                // Opcional: Restaurar el estado para si cierran la nueva pestaña
                setTimeout(() => {
                    container.classList.remove('exiting');
                    document.body.style.backgroundColor = 'var(--bg-color)';
                    projectButtons.forEach(btn => btn.disabled = false);
                }, 50); // Un pequeño retardo para asegurar la redirección
                
            }, 500); // Mismo tiempo que la transición en CSS (0.5s)
        });
    });
});


