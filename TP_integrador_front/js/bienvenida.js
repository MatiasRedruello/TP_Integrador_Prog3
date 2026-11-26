// Selecciono los elementos del DOM que necesito manipular
const formBienvenida = document.getElementById("form-bienvenida");
const inputNombre = document.getElementById("input-nombre");
const mensajeError = document.getElementById("mensaje-error");

// Escucho el envío del formulario de bienvenida
formBienvenida.addEventListener("submit", (event) => {
    // Evito que el formulario recargue la página por defecto
    event.preventDefault();

    // Obtengo el valor escrito y le saco los espacios en blanco de los extremos
    const nombreUsuario = inputNombre.value.trim();

    // Valido que el nombre tenga al menos 3 caracteres
    if (nombreUsuario.length < 3) {
        mensajeError.textContent = "Por favor, ingresá un nombre de al menos 3 letras.";
        return;
    }

    // Limpio cualquier mensaje de error previo
    mensajeError.textContent = "";

    // Guardo el nombre del cliente en sessionStorage para usarlo en el catálogo y el ticket
    sessionStorage.setItem("nombreUsuario", nombreUsuario);

    // Redirijo al cliente hacia la pantalla del catálogo de productos
    window.location.href = "productos.html";
});