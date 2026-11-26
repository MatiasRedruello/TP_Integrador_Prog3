/*===================
Middlewares-> funciones que se ejecutan entre la req y las res se peude aplicar en todas (de aplicacion)o en algunas rutas.
=====================*/

//Middleware "logger" para mostrar pór consola las solicitudes de nuestro servidor,middleware de aplicacion
const loggerUrl = (req,res,next)=>{
    let fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()} ]${req.method} ${req.url} `);
    next();// Pasemos al siguiete middleware o a respuesta

}
//middleware para filtrar id no validos
const validateId = (req, res, next) => {
    const id = Number(req.params.id);
    // Si no es un número entero o es menor/igual a 0, es un error del cliente (400)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "El ID debe ser un número entero positivo"
        });
    }
    req.id = id;
    next();
};

//middleware para validar prodcutos
const validateProducts  = (req, res, next) =>{
    const categoriasValidas = ["urbanas", "deportivas"];
    const {name, image, price, category} = req.body;
    const errores = [];



    if(!name || !image || !price || !category){
        errores.push("Faltan campos requeridos");
    }

    if(typeof name != "string" || name.trim().length < 2){
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if(typeof price != "number" || price <=0){
        errores.push("El precio debe ser un numero mayor  a 0");
    }

    if(!categoriasValidas.includes(category)){
        errores.push("Categoria invalida");
    }
    if(errores.length > 0 ){
        return res.status(400).json({
            message: "Datos invalidos",
            listaErrores: errores
        });
    }
    next();

}


//middleware de ruta para proteger las vistas del admin

const requireLogin = (req,res,next) =>{
    if(!req.session.user){
        return res.redirect("/login");
    }

    next();
}

export {
    loggerUrl,
    validateId,
    validateProducts,
    requireLogin
}