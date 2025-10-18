document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const mensajeExito = document.getElementById('mensajeExito');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Previene el envío real del formulario
        
        // Limpiar errores previos
        limpiarErrores();
        
        // Validar campos
        let esValido = true;
        
        // Validar nombre
        const nombre = document.getElementById('nombre').value.trim();
        if (nombre === '') {
            mostrarError('nombre', 'El nombre es requerido.');
            esValido = false;
        }
        
        // Validar email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            mostrarError('email', 'El email es requerido.');
            esValido = false;
        } else if (!emailRegex.test(email)) {
            mostrarError('email', 'El email debe tener un formato válido (ej: usuario@dominio.com).');
            esValido = false;
        }
        
        // Validar mensaje
        const mensaje = document.getElementById('mensaje').value.trim();
        if (mensaje === '') {
            mostrarError('mensaje', 'El mensaje es requerido.');
            esValido = false;
        }
        
        if (esValido) {
            // Simular envío exitoso
            mensajeExito.style.display = 'block';
            form.reset(); // Limpiar formulario
            setTimeout(() => {
                mensajeExito.style.display = 'none';
            }, 3000);
        }
    });
    
    function mostrarError(campoId, mensaje) {
        const errorElement = document.getElementById('error' + campoId.charAt(0).toUpperCase() + campoId.slice(1));
        errorElement.textContent = mensaje;
    }
    
    function limpiarErrores() {
        const errores = document.querySelectorAll('.error');
        errores.forEach(error => error.textContent = '');
    }
});
