document.addEventListener('DOMContentLoaded', function() {
    console.log('¡Bienvenido a Perú Viajes!');

    document.querySelectorAll('a[href^="#"]').forEach(ancla => {
        ancla.addEventListener('click', function(e) {
            const destino = this.getAttribute('href');
            if (destino !== '#') {
                e.preventDefault();
                const elemento = document.querySelector(destino);
                if (elemento) {
                    elemento.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    const formulario = document.querySelector('.formulario-contacto');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); 

            alert('¡Mensaje enviado con éxito! Gracias por contactarnos. Te responderemos pronto.');
            formulario.reset();
        });
    }

    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            navbar.style.transition = 'background-color 0.3s ease';
        } else {
            navbar.style.backgroundColor = '';
        }
    });
});
