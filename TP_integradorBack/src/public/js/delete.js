const contenedorProductos = document.getElementById("contenedor-productos");
const getIdProductoForm = document.getElementById("getIdProductoForm");
const urlBase = "http://localhost:3000"

getIdProductoForm.addEventListener("submit", async event =>{
    event.preventDefault(); //evitamos el envio pordefecto del form
    //extraemos el valor del campo id
    const idProd = Number(event.target.idProd.value.trim());
    if(!idProd || idProd <= 0){
        return mostrarMensaje("error","Ingresa un id valido");
    }    

    try{
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        const data = await response.json();

        if(!response.ok){
            return mostrarMensaje("error",data.message);
        }

        const producto = data.payload[0]; //estoy enviando una rray de objetos, por eso le agrego el indice cero para que normpa


        renderizarProducto(producto);

    }catch (error){ 
        console.error("Error al obtener producto: ",error.message);
        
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

    const pBtn = document.createElement("p");
    
    const btn = document.createElement("button");
    btn.textContent = "Eliminar producto";
    btn.className = "btn";

    liProducto.appendChild(img);
    liProducto.appendChild(p);
    pBtn.appendChild(btn);
    liProducto.appendChild(pBtn);
    ulContenedor.appendChild(liProducto);
    contenedorProductos.appendChild(ulContenedor);

    btn.addEventListener("click",event =>{
        event.stopPropagation();

        const confirmacion = confirm("¿Quieres eliminar este producto?");
        if(!confirmacion){
            alert("Eliminacion cancelada");
        }else{
            eliminarProducto(producto.id);

        }
    })
};
async function eliminarProducto(id){

    try{
        const response = await fetch(`${urlBase}/api/products/${id}`,{
            method: "DELETE"

        });
        
        const result = await response.json();
        if(!response.ok){
            return mostrarMensaje("error",result.message);
        }
        mostrarMensaje("exito", result.message);
        
    

    }catch (error){
        console.error("Error en la solicitud DELETE", error);
        // Muestro el error de conexión visualmente en pantalla en lugar de usar alert()
        mostrarMensaje("error", "Error de conexion con el servidor");
    }

}
function mostrarMensaje(estado, mensaje){
    const p = document.createElement("p");
    p.textContent = `${mensaje}`;
    p.classList.add("mensaje");/*no jode que tenga el mismo nombre, no lo paso como parametro*/
    p.classList.add(`${estado}`);

    contenedorProductos.innerHTML = ""
    contenedorProductos.appendChild(p);
}