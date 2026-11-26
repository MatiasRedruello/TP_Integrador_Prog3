//Archivo de barril que centraliza todas las rutas.Importa las rutas con un nombre y las exporta con el mismo nombre
//importamos las urutas de product routes con estenombre
import {  default as productRoutes } from "./products.routes.js";
import { default as viewRoutes } from "./view.routes.js";
import { default as authRoutes } from "./auth.routes.js";
import { default as usersRoutes } from "./user.routers.js";
import { default as salesRoutes } from "./sales.routes.js";
//aca se van aimportar las rutas de los archivos como views,auth,etc


//exportamos rutas
export{
    productRoutes,
    viewRoutes,
    authRoutes,
    usersRoutes,
    salesRoutes
}
