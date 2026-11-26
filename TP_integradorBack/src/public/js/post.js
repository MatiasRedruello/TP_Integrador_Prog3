const contenedorProductos = document.getElementById("contenedor-productos");
const createProductProductoForm = document.getElementById("createProductsForm");
const urlBase = "http://localhost:3000"

function validarFormulario(data){
    const errores = [];

    if(!data.name || data.name.trim().length <2){
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if(!data.price ){
        errores.push("El precio debe ser un numero mayor a cero");
    }

    if(!data.category){
        errores.push("Debe seleccionar una categoria");
    }

    return errores;

}

function mostrarListaErrores(array){
    let htmlErrores = "";

    array.forEach(error => {
        htmlErrores += `<p class="mensaje error">${error}</p>`;
    });

    contenedorProductos.innerHTML = htmlErrores;
}

function mostrarMensaje(estado, mensaje){
    const p = document.createElement("p");
    p.textContent = `${mensaje}`;
    p.classList.add("mensaje");/*no jode que tenga el mismo nombre, no lo paso como parametro*/
    p.classList.add(`${estado}`);

    contenedorProductos.innerHTML = ""
    contenedorProductos.appendChild(p);
}


createProductProductoForm.addEventListener("submit", async event =>{
    event.preventDefault(); //evitamos el envio pordefecto del form
    

    //Agarramos todo lo que viene en el form y lo convertimos en un objeto nativo que es el formdata
    const formData = new FormData(event.target);

    //Convertimos este objeto formData en un objeto literal de javascript
    const formObj = Object.fromEntries(formData.entries());

    formObj.price = Number(formObj.price); //convertimos a number
    formObj.name = formObj.name.trim();//limpiamos espacios en el nombre

    const errores = validarFormulario(formObj);

    if(errores.length > 0){
        console.error(errores);
        return mostrarListaErrores(errores);
    }
    try{
        /*Esta peticion la manejo asi porque a diferencia de las peticiones get
        (que no tengo que especificar anda porque lo hace por defecto) aca si tengo que especificar y lo
        hago mediante el segundo argumento*/
        const response = await fetch(`${urlBase}/api/products`,{
            method:"POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formObj)
        });
        
        const data = await response.json();
        if(!response.ok){
            return mostrarMensaje("error",data.message);
        }

        mostrarMensaje("exito", data.message);
        createProductsForm.reset();
    }catch (error){
        console.error("Error al enviar los datos: ",error);
        mostrarMensaje("error","Error al enviar los datos")
    }
});