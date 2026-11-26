

const contenedorProductos = document.getElementById("contenedor-productos");
const getIdProductoForm = document.getElementById("getIdProductoForm");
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

getIdProductoForm.addEventListener("submit", async event =>{
    event.preventDefault(); //evitamos el envio pordefecto del form
    //extraemos el valor del campo id
    const idProd = event.target.idProd.value.trim();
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
    btn.textContent = "Actualizar producto";
    btn.className = "btn";
    

    liProducto.appendChild(img);
    liProducto.appendChild(p);
    pBtn.appendChild(btn);
    liProducto.appendChild(pBtn);
    ulContenedor.appendChild(liProducto);
    contenedorProductos.appendChild(ulContenedor);

    btn.addEventListener("click",event =>{
        event.stopPropagation();

        const confirmacion = confirm("¿Quieres modificar este producto?");
        if(!confirmacion){
            alert("Modificacion cancelada");
        }else{
            modificarProducto(producto);
            //Una vez eliminado el prducto limpiamos la pantalla
            
        }
    })
};
async function modificarProducto(producto){
    console.table(producto);
    // Limpio el contenedor para borrar el botón anterior y evitar que se me apilen formularios al lado
    contenedorProductos.innerHTML = "";

    // SECTION
    const section = document.createElement("section");
    section.className = "updateProduct-container";

    // H2
    const h2 = document.createElement("h2");
    h2.textContent = "Actualizar producto";

    // FORM
    const form = document.createElement("form");
    form.id = "updateProductsForm";

    // LABEL CATEGORIA
    const labelCategory = document.createElement("label");
    labelCategory.textContent = "Categoria";
    labelCategory.htmlFor = "categoryProd";

    // SELECT
    const selectCategory = document.createElement("select");
    selectCategory.name = "category";
    selectCategory.id = "categoryProd";
    selectCategory.required = true;

    // OPCION URBANAS
    const optionUrbanas = document.createElement("option");
    optionUrbanas.value = "urbanas";
    optionUrbanas.textContent = "Urbanas";

    // OPCION DEPORTIVAS
    const optionDeportivas = document.createElement("option");
    optionDeportivas.value = "deportivas";
    optionDeportivas.textContent = "Deportivas";

    // LABEL IMAGEN
    const labelImage = document.createElement("label");
    labelImage.textContent = "Imagen";
    labelImage.htmlFor = "imageProd";

    // INPUT IMAGEN
    const inputImage = document.createElement("input");
    inputImage.type = "text";
    inputImage.name = "image";
    inputImage.id = "imageProd";
    inputImage.value = producto.image;
    inputImage.required = true;

    // LABEL NOMBRE
    const labelName = document.createElement("label");
    labelName.textContent = "Nombre";
    labelName.htmlFor = "nameProd";

    // INPUT NOMBRE
    const inputName = document.createElement("input");
    inputName.type = "text";
    inputName.name = "name";
    inputName.id = "nameProd";
    inputName.value = producto.name;
    inputName.required = true;

    // LABEL PRECIO
    const labelPrice = document.createElement("label");
    labelPrice.textContent = "Precio";
    labelPrice.htmlFor = "priceProd";

    // INPUT PRECIO
    const inputPrice = document.createElement("input");
    inputPrice.type = "number";
    inputPrice.name = "price";
    inputPrice.id = "priceProd";
    inputPrice.value = producto.price;
    inputPrice.required = true;

    // LABEL ACTIVE
    const labelActive = document.createElement("label");
    labelActive.textContent = "Estado";
    labelActive.htmlFor = "activeProd";

    // SELECT ACTIVE
    const selectActive = document.createElement("select");
    selectActive.name = "active";
    selectActive.id = "activeProd";
    selectActive.required = true;

    // OPTION ACTIVE
    const optionActive = document.createElement("option");
    optionActive.value = "1";
    optionActive.textContent = "Activo";

    // OPTION INACTIVE
    const optionInActive = document.createElement("option");
    optionInActive.value = "0";
    optionInActive.textContent = "Inactivo";

    // INPUT SUBMIT
    const inputSubmit = document.createElement("input");
    inputSubmit.type = "submit";
    inputSubmit.value = "Modificar producto";
    inputSubmit.className = "btn";
    // ARMADO DEL FORMULARIO
    selectCategory.appendChild(optionUrbanas);
    selectCategory.appendChild(optionDeportivas);
    // Asigno el valor recién acá cuando las opciones ya existen dentro del select
    selectCategory.value = producto.category;

    form.appendChild(labelCategory);
    form.appendChild(selectCategory);

    form.appendChild(labelImage);
    form.appendChild(inputImage);

    form.appendChild(labelName);
    form.appendChild(inputName);

    form.appendChild(labelPrice);
    form.appendChild(inputPrice);

    selectActive.appendChild(optionActive);
    selectActive.appendChild(optionInActive);
    // Hago lo mismo con el estado para que quede marcado el que viene de la base de datos
    selectActive.value = String(producto.active);

    form.appendChild(labelActive);
    form.appendChild(selectActive);

    form.appendChild(inputSubmit);

    // ARMADO DE LA SECTION
    section.appendChild(h2);
    section.appendChild(form);

    contenedorProductos.appendChild(section);

    form.addEventListener("submit", event => {
        actualizarProducto(event, producto.id);
    });
}

async function actualizarProducto(event,id){
    event.preventDefault();

    const formData = new FormData(event.target);

    const formObj = Object.fromEntries(formData.entries());

    formObj.price = Number(formObj.price); //convertimos a number
    formObj.name = formObj.name.trim();//limpiamos espacios en el nombre


    const errores = validarFormulario(formObj);

    if(errores.length > 0){
        console.error(errores);
        return mostrarListaErrores(errores);
    }            

    try{

        const response = await fetch(`${urlBase}/api/products/${id}`,{
            method: "PUT",
            headers:{
                "Content-Type": "application/json"
                
            },
            body: JSON.stringify(formObj)
        });

        console.log(response);
        const result = await response.json();

        if(!response.ok){
            return mostrarMensaje("error",result.message);
        }

        mostrarMensaje("exito", result.message);



    }catch (error){
        console.error("Error en la actualizacion de producto", error)
    }
}