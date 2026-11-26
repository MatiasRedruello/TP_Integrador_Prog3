const contenedorProductos = document.getElementById("contenedor-productos");
const getIdProductoForm = document.getElementById("getIdProductoForm");
const urlBase = "http://localhost:3000"

getIdProductoForm.addEventListener("submit", async event =>{
    event.preventDefault(); //evitamos el envio pordefecto del form
    //extraemos el valor del campo id
    const idProd = event.target.idProd.value.trim();

    if(!idProd || idProd <= 0 ){
        return mostrarMensaje("error","Ingresa un id valido");
    }

    try{
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        
        const data = await response.json();
        
        //para filtrar errores 400 o 500 lo filtramos con response.ok
        if(!response.ok){
            mostrarMensaje("error",data.message);
            return;
        }
        
        const producto = data.payload[0]; //estoy enviando una rray de objetos, por eso le agrego el indice cero para que normpa

        renderizarProducto(producto);

    }catch (error){ 
        console.error("Error al obtener producto: ",error.message);
        mostrarMensaje("error","Error de conexion con el servidor");
        
    }
});

function renderizarProducto(producto){
    
    contenedorProductos.innerHTML ="";

    const ulContenedor = document.createElement("ul");
    ulContenedor.className = "lista-conteiner";

    const liProducto = document.createElement("li");
    liProducto.className = "lista-producto";

    const img = document.createElement("img");
    img.src =`${producto.image}`;
    img.alt = `${producto.name}`;
    img.className = "lista-producto_img";

    const p = document.createElement("p");
    p.textContent = `Id: ${producto.id} / Nombre: ${producto.name} / Precio: $${producto.price}`;

    liProducto.appendChild(img);
    liProducto.appendChild(p);
    ulContenedor.appendChild(liProducto);
    contenedorProductos.appendChild(ulContenedor);

};

function mostrarMensaje(estado, mensaje){
    const p = document.createElement("p");
    p.textContent = `${mensaje}`;
    p.classList.add("mensaje");
    p.classList.add(`${estado}`);


    contenedorProductos.innerHTML="";
    contenedorProductos.appendChild(p);
} 