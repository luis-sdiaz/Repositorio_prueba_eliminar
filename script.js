// Seleccionamos los elementos del DOM de forma limpia
const btnAccion = document.querySelector('#btn-accion');
const contadorText = document.querySelector('#contador');
const mensajeFeedback = document.querySelector('#mensaje-feedback');

// Variable de control
let totalTareas = 0;

// Escuchador de eventos para el botón
btnAccion.addEventListener('click', () => {
    totalTareas++;
    
    // Actualizamos el número en pantalla
    contadorText.textContent = totalTareas;
    
    // Animación y texto dinámico de feedback
    btnAccion.textContent = '¡Tarea Añadida con Éxito!';
    btnAccion.classList.remove('from-indigo-600', 'to-purple-600');
    btnAccion.classList.add('from-emerald-600', 'to-teal-600');
    
    mensajeFeedback.textContent = `Última acción registrada a las ${new Date().toLocaleTimeString()}`;
    
    // Restauramos el estado original del botón después de 1 segundo
    setTimeout(() => {
        btnAccion.textContent = 'Registrar Nueva Tarea';
        btnAccion.classList.remove('from-emerald-600', 'to-teal-600');
        btnAccion.classList.add('from-indigo-600', 'to-purple-600');
    }, 1000);
});