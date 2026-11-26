// Defino la URL base de mi API REST
const URL_API = "http://localhost:3000/api/products/active";

// Verifico que el cliente haya ingresado su nombre en la pantalla de bienvenida
const nombreUsuario = sessionStorage.getItem("nombreUsuario");

if (!nombreUsuario) {
    // Si no hay nombre guardado, lo redirijo al inicio para cumplir con el flujo
    window.location.href = "index.html";
}

// Selecciono los elementos del DOM que voy a actualizar
const spanNombreCliente = document.getElementById("nombre-cliente");
const spanContadorCarrito = document.getElementById("contador-carrito");
// Selecciono los contenedores de mis dos categorías de zapatillas
const contenedorUrbanas = document.getElementById("contenedor-urbanas");
const contenedorDeportivas = document.getElementById("contenedor-deportivas");
const mensajeFeedback = document.getElementById("mensaje-feedback");

// Muestro el nombre del cliente en el encabezado
spanNombreCliente.textContent = nombreUsuario;

// Funciones para manejar el carrito en localStorage 

// Leo el carrito guardado en localStorage (si no existe todavía, devuelvo un array vacío)
function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
}

// Guardo el array actualizado en localStorage y refresco el contador visual
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();
}

// Sumo las cantidades de todos los productos del carrito para mostrarlas arriba
function actualizarContadorCarrito() {
    const carrito = obtenerCarrito();
    let totalUnidades = 0;

    carrito.forEach((item) => {
        totalUnidades += item.cantidad;
    });

    spanContadorCarrito.textContent = totalUnidades;
}

// Agrego un producto al carrito o incremento su cantidad si ya estaba cargado
function agregarAlCarrito(producto) {
    const carrito = obtenerCarrito();

    // Busco si el producto ya existe en el carrito por su ID
    const productoExistente = carrito.find((item) => item.id === producto.id);

    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            id: producto.id,
            name: producto.name,
            price: Number(producto.price),
            image: producto.image,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);

    // Muestro un aviso breve al cliente
    mensajeFeedback.textContent = `Agregaste "${producto.name}" al carrito.`;
}

// -Funciones para traer y renderizar los productos desde la API 

// Creo la tarjeta HTML de un producto y le conecto el evento click al botón
function crearTarjetaProducto(producto) {
    const card = document.createElement("article");
    card.className = "card-producto";

    const img = document.createElement("img");
    img.className = "card-img";
    img.src = producto.image;
    img.alt = producto.name;

    const titulo = document.createElement("h3");
    titulo.className = "card-titulo";
    titulo.textContent = producto.name;

    const precio = document.createElement("p");
    precio.className = "card-precio";
    precio.textContent = `$${producto.price}`;

    const botonAgregar = document.createElement("button");
    botonAgregar.type = "button";
    botonAgregar.className = "btn-agregar";
    botonAgregar.textContent = "Agregar al carrito";

    // Escucho el clic para agregar este producto específico al carrito
    botonAgregar.addEventListener("click", () => {
        agregarAlCarrito(producto);
    });

    card.appendChild(img);
    card.appendChild(titulo);
    card.appendChild(precio);
    card.appendChild(botonAgregar);

    return card;
}

// Renderizo las zapatillas divididas en mis dos categorías
function renderizarCatalogo(productos) {
    contenedorUrbanas.innerHTML = "";
    contenedorDeportivas.innerHTML = "";

    // Filtro los productos activos según su categoría
    const urbanas = productos.filter((prod) => prod.category === "urbanas");
    const deportivas = productos.filter((prod) => prod.category === "deportivas");

    if (urbanas.length === 0) {
        contenedorUrbanas.innerHTML = '<p class="texto-vacio">No hay zapatillas urbanas disponibles en este momento.</p>';
    } else {
        urbanas.forEach((zapatilla) => {
            const tarjeta = crearTarjetaProducto(zapatilla);
            contenedorUrbanas.appendChild(tarjeta);
        });
    }

    if (deportivas.length === 0) {
        contenedorDeportivas.innerHTML = '<p class="texto-vacio">No hay zapatillas deportivas disponibles en este momento.</p>';
    } else {
        deportivas.forEach((zapatilla) => {
            const tarjeta = crearTarjetaProducto(zapatilla);
            contenedorDeportivas.appendChild(tarjeta);
        });
    }
}

// Pido los productos activos al servidor mediante fetch
async function obtenerProductosActivos() {
    try {
        mensajeFeedback.textContent = "Cargando productos...";

        const response = await fetch(URL_API);

        if (!response.ok) {
            throw new Error("No se pudieron obtener los productos activos");
        }

        const data = await response.json();
        mensajeFeedback.textContent = "";

        // Paso el array payload que devuelve mi API a la función que dibuja las tarjetas
        renderizarCatalogo(data.payload);

    } catch (error) {
        console.error("Error al cargar el catálogo:", error);
        mensajeFeedback.textContent = "Error al conectar con el servidor. Verificá que el Backend esté encendido.";
    }
}

// Inicializo el contador del carrito y cargo los productos al abrir la página
actualizarContadorCarrito();
obtenerProductosActivos();