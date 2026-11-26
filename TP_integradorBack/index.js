/*================
 IMPORTACIONES
 ================*/
import express, { json, response } from "express";
import environments from "./src/api/config/environments.js";
import cors from 'cors';
import { loggerUrl } from "./src/api/middlewares/middlewares.js";
import { authRoutes, productRoutes, salesRoutes, usersRoutes, viewRoutes } from "./src/api/routes/index.js";
import { __dirname } from "./src/utils/index.js";
import { join } from "./src/utils/index.js";
import session from "express-session";
/*===================
Config
=====================*/
const {port, session_key} = environments;
const app = express();//instancio de express en app
const PORT = port;//Inportamos a environment desde dotenv y de este exportamos, luego importamos aqui desde environment el puerto

app.set("view engine","ejs")//Configuramos ejs como motor de plantillas
app.set("views", join(__dirname,"src/views"))//Apuntamos a la carpetas de las vistas

/*===================
Middlewares-> funciones que se ejecutan entre la req y las res se peude aplicar en todas (de aplicacion)o en algunas rutas.
=====================*/

app.use(cors()); // Middeware CORS basico para permitir todas las solicitudes, middleware de aplicacion

//Middleware "logger" para mostrar pór consola las solicitudes de nuestro servidor,middleware de aplicacion
app.use(loggerUrl)

//Parseamos el json qie enviamos en los forularios para recibirlos como objetos
app.use(express.json());//parseamos el JSOn recibido en el body automaticamente


app.use(express.urlencoded({extended: true}))//paesramos el url encode enviadopor los form html

//Middleware para servir archivos estaticos

app.use(express.static(join(__dirname,"src/public")));

app.use(session({
    secret: session_key, //contraseña que firma las cookies apra evitar manipulacion
    resave: false,// evita guardar la sesion si no hubo cambios
    saveUninitialized: true //no guarda sesiones vacias
}))
/*===============
ENDPOINTS -> combinaicon entre URL + Verbo HTTP + logica de lo que hace
Le damos al cliennte unos puntos de entrada "puentes" a la base de datos
===============*/


app.get("/",(req,res)=>{
    res.send("hola mundo desde  jajaexpress.js");
});

/*=========================
RUTAS
=======================*/

// Rutas API rest--> ahora todas las peticiones que apunten a /api/prodcuts redirigimos aproducts.routes
app.use("/api/products", productRoutes);

//Rutas de ususario
app.use("/api/users", usersRoutes)

//Rutas vistas
app.use("/dashboard", viewRoutes)



//Rutas de autenticacion

app.use("/", authRoutes);


app.listen(PORT,()=>{
console.log(`Servidor corriendo en el puerto jttp://localhost:${PORT}`);
});

// Monto las rutas de ventas 
app.use("/api/sales", salesRoutes);