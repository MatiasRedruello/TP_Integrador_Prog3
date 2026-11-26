/*===============
CONTROLADORES DE  AUTENTICACION:
-Es el controlador de autenticación del Backoffice. 
-Su función es manejar todo el ciclo de acceso del administrador: 
    *Mostrar la pantalla de login 
    *Validar las credenciales enviadas desde el formulario contra la base de datos usando bcrypt
    *Crear la sesión con express-session si los datos son correctos  
    *Destruir esa sesión cuando el administrador cierra sesión.
============== */

//Importo el modelo de usuarios para consultar la tabla users en MySQL
import userModels from "../models/user.models.js";
//Importo para poder comparar la contraseña ingresada con el  hash guardado en mi BBDD
import bcrypt from "bcrypt";

//renderiza la vista login.ejs
export const vistaLogin = (req,res)=>{
    res.render("login",{
        title: "Login Admin",
        about: "Introduzca sus credenciales"
    })
}

//Procesa los datos del formulario de login
export const logingUserAdmin  = async (req,res)=>{
    try {
        // podemos recibir los datos de email y password de login.ejs  ya como un objetos gracia al middleware app.use(express.urlencoded)
        const { email, password} = req.body; 

        // Valido que no vengan campos vacíos asi evitamos una consulta innecesarioa a la bbdd
        if(!email || !password){
            return res.render("login",{
                title: "Login Admin",
                about: "Introduzca sus credenciales",
                error: "Todos los campos son obligatorios"
            })
        }


        //Consulto al modelo si existe un administrador con ese email y desestructuro.Nos comunicamos con la base d edatos
        const [rows] = await userModels.selectAdminUsers(email);
       //Si el array viene vacío, el email no está registrado; vuelvo a renderizar login mostrando el error
       if(rows.length ===0){
        return res.render("login", {
                title: "Login Admin",
                about: "Introduzca sus credenciales",
                error: "No existe usuario admin"            
        });

       }
       
        const user = rows[0];

        //traemos el user y vamos a comparar si hasheando su password coincide con el password guardado en la base de datos
        const match = await bcrypt.compare(password,user.password);

        if(match){
            // Si coinciden, creo la sesión guardando los datos básicos del admin en req.session.user (sin la contraseña)
            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email
            }
    
            // guardada la sesion redirijo al dashboar principal
            res.redirect("/dashboard/principal");
        
       }else{
            return res.render("login", {
                title: "Login Admin",
                about: "Introduzca sus credenciales",
                error: "COnraseña invalida"            
        });
       }


    } catch (error) {
       
        console.error("Error en el login:", error);
        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

//cierra la sesión activa del administrador y lo devuelve al login
export const logoutUserAdmin = (req, res) => {
    // Destruyo la sesión almacenada en el servidor mediante express-session
    req.session.destroy((err) => {
        if (err) {
            console.error("Error al destruir la sesion:", err);
            return res.status(500).json({
                message: "Error al destruir la sesion"
            });
        }

        // Redirijo recién acá adentro, una vez que la sesión se destruyó sin errores
        res.redirect("/login");
    });
}