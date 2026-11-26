// Defino la URL del endpoint de ventas de mi Backend
const URL_VENTAS = "http://localhost:3000/api/sales";

// Verifico que el cliente haya ingresado su nombre en la pantalla de bienvenida
const nombreUsuario = sessionStorage.getItem("nombreUsuario");

if (!nombreUsuario) {
    window.location.href = "index.html";
}

// Selecciono los elementos del DOM que voy a manipular
const spanNombreCliente = document.getElementById("nombre-cliente");
const listaCarrito = document.getElementById("lista-carrito");
const resumenCarrito = document.getElementById("resumen-carrito");
const totalCarrito = document.getElementById("total-carrito");
const btnVaciar = document.getElementById("btn-vaciar");
const btnConfirmar = document.getElementById("btn-confirmar");
const mensajeCarrito = document.getElementById("mensaje-carrito");

// Selecciono los elementos del modal de confirmación
const modalConfirmacion = document.getElementById("modal-confirmacion");
const modalTextoTotal = document.getElementById("modal-texto-total");
const btnCancelarModal = document.getElementById("btn-cancelar-modal");
const btnAceptarModal = document.getElementById("btn-aceptar-modal");

// Muestro el nombre del cliente en el encabezado
spanNombreCliente.textContent = nombreUsuario;

// leer y actualizar el carrito en localStorage 

function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
}

// Calculo el precio total de todo el pedido usando reduce
function calcularTotal(carrito) {
    return carrito.reduce((acumulador, item) => {
        return acumulador + item.price * item.cantidad;
    }, 0);
}

// Sumo o resto 1 unidad a un producto según su ID
function cambiarCantidad(idProducto, delta) {
    let carrito = obtenerCarrito();

    carrito = carrito.map((item) => {
        if (item.id === idProducto) {
            return { ...item, cantidad: item.cantidad + delta };
        }
        return item;
    });

    // Si algún producto quedó con cantidad 0 o menos, lo saco del carrito
    carrito = carrito.filter((item) => item.cantidad > 0);

    guardarCarrito(carrito);
}

// Elimino un producto completo del carrito sin importar cuántas unidades tenía
function eliminarProducto(idProducto) {
    const carrito = obtenerCarrito();
    const carritoActualizado = carrito.filter((item) => item.id !== idProducto);
    guardarCarrito(carritoActualizado);
}

// Renderizado de la lista de ítems del carrito 

function renderizarCarrito() {
    const carrito = obtenerCarrito();
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        resumenCarrito.style.display = "none";
        listaCarrito.innerHTML = `
            <div class="carrito-vacio">
                <p>Todavía no agregaste productos a tu pedido.</p>
                <a href="productos.html" class="btn-carrito">Volver al catálogo</a>
            </div>
        `;
        return;
    }

    resumenCarrito.style.display = "flex";

    carrito.forEach((item) => {
        const fila = document.createElement("article");
        fila.className = "item-carrito";

        const infoDiv = document.createElement("div");
        infoDiv.className = "item-info";

        const img = document.createElement("img");
        img.className = "item-img";
        img.src = item.image;
        img.alt = item.name;

        const detalleDiv = document.createElement("div");
        detalleDiv.className = "item-detalle";

        const titulo = document.createElement("h3");
        titulo.textContent = item.name;

        const precioUnitario = document.createElement("p");
        precioUnitario.className = "item-precio-unitario";
        precioUnitario.textContent = `Precio unitario: $${item.price}`;

        detalleDiv.appendChild(titulo);
        detalleDiv.appendChild(precioUnitario);
        infoDiv.appendChild(img);
        infoDiv.appendChild(detalleDiv);

        const controlesDiv = document.createElement("div");
        controlesDiv.className = "controles-cantidad";

        const btnRestar = document.createElement("button");
        btnRestar.type = "button";
        btnRestar.className = "btn-cantidad";
        btnRestar.textContent = "-";
        btnRestar.addEventListener("click", () => cambiarCantidad(item.id, -1));

        const spanCantidad = document.createElement("span");
        spanCantidad.className = "cantidad-valor";
        spanCantidad.textContent = item.cantidad;

        const btnSumar = document.createElement("button");
        btnSumar.type = "button";
        btnSumar.className = "btn-cantidad";
        btnSumar.textContent = "+";
        btnSumar.addEventListener("click", () => cambiarCantidad(item.id, 1));

        controlesDiv.appendChild(btnRestar);
        controlesDiv.appendChild(spanCantidad);
        controlesDiv.appendChild(btnSumar);

        const subtotal = document.createElement("p");
        subtotal.className = "item-subtotal";
        subtotal.textContent = `$${item.price * item.cantidad}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.className = "btn-eliminar";
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => eliminarProducto(item.id));

        fila.appendChild(infoDiv);
        fila.appendChild(controlesDiv);
        fila.appendChild(subtotal);
        fila.appendChild(btnEliminar);

        listaCarrito.appendChild(fila);
    });

    const total = calcularTotal(carrito);
    totalCarrito.textContent = `$${total}`;
}

//  Generación del comprobante PDF con jsPDF 

function imprimirTicket(carrito, total, saleId, fechaTexto) {
    // Extraigo la clase jsPDF del objeto global window
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Controlo la posición vertical (eje Y) para ir bajando línea por línea
    let y = 20;

    // Encabezado del ticket
    doc.setFontSize(18);
    doc.text("Alta llanta - Comprobante", 20, y);
    y += 12;

    doc.setFontSize(11);
    doc.text(`Ticket N°: ${saleId}`, 20, y);
    y += 7;
    doc.text(`Fecha: ${fechaTexto}`, 20, y);
    y += 7;
    doc.text(`Cliente: ${nombreUsuario}`, 20, y);
    y += 10;

    doc.line(20, y, 190, y);
    y += 10;

    // Detalle de cada producto comprado
    doc.setFontSize(12);
    carrito.forEach((item) => {
        const subtotal = item.price * item.cantidad;
        doc.text(`${item.cantidad}x ${item.name} ($${item.price} c/u) - $${subtotal}`, 20, y);
        y += 8;
    });

    y += 4;
    doc.line(20, y, 190, y);
    y += 12;

    // Total final
    doc.setFontSize(14);
    doc.text(`Total pagado: $${total}`, 20, y);

    // Descargo el archivo PDF con un nombre único usando la fecha
    const nombreArchivo = `ticket-${saleId}-${Date.now()}.pdf`;
    doc.save(nombreArchivo);
}

// --- Registro de la venta en el Backend y cierre de sesión ---

async function registrarVenta() {
    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        return;
    }

    const total = calcularTotal(carrito);

    // Armo el array plano de IDs repitiendo cada ID según su cantidad para la tabla product_sales
    const idProductos = [];
    carrito.forEach((item) => {
        for (let i = 0; i < item.cantidad; i++) {
            idProductos.push(item.id);
        }
    });

    // Formateo la fecha actual en formato compatible con MySQL (YYYY-MM-DD HH:MM:SS)
    const ahora = new Date();
    const fechaMySQL = ahora.toISOString().slice(0, 19).replace("T", " ");
    const fechaLegible = ahora.toLocaleString("es-AR");

    const datosVenta = {
        date: fechaMySQL,
        total_price: total,
        user_name: nombreUsuario,
        products: idProductos
    };

    try {
        btnAceptarModal.disabled = true;
        mensajeCarrito.textContent = "Procesando compra...";

        const response = await fetch(URL_VENTAS, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datosVenta)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Error al registrar la venta");
        }

        // Genero y descargo el ticket en PDF con el ID de venta devuelto por el servidor
        imprimirTicket(carrito, total, result.saleId, fechaLegible);

        // Limpio el carrito y el nombre del cliente para dejar el tótem listo para el próximo usuario
        localStorage.removeItem("carrito");
        sessionStorage.removeItem("nombreUsuario");

        modalConfirmacion.classList.add("modal-oculto");
        mensajeCarrito.textContent = "¡Compra confirmada! Descargando tu ticket...";

        // Redirijo a la pantalla de bienvenida después de 1.5 segundos
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    } catch (error) {
        console.error("Error al confirmar la compra:", error);
        modalConfirmacion.classList.add("modal-oculto");
        mensajeCarrito.textContent = "Hubo un error al registrar la venta. Intentá nuevamente.";
        btnAceptarModal.disabled = false;
    }
}

// Eventos de botones y modal 

btnVaciar.addEventListener("click", () => {
    localStorage.removeItem("carrito");
    mensajeCarrito.textContent = "";
    renderizarCarrito();
});

// Abro el modal de confirmación al hacer clic en Confirmar compra
btnConfirmar.addEventListener("click", () => {
    const carrito = obtenerCarrito();
    const total = calcularTotal(carrito);
    modalTextoTotal.textContent = `Total a pagar: $${total}. ¿Deseás finalizar la compra?`;
    modalConfirmacion.classList.remove("modal-oculto");
});

// Cierro el modal si el cliente cancela
btnCancelarModal.addEventListener("click", () => {
    modalConfirmacion.classList.add("modal-oculto");
});

// Ejecuto la venta y descarga del ticket al confirmar dentro del modal
btnAceptarModal.addEventListener("click", registrarVenta);

// Dibujo el carrito apenas carga la pantalla
renderizarCarrito();