// importamos el modulo mysql2 en modo promesasapra poder hacer peticiones asicronas a la base de datos
import mysql2 from "mysql2/promise";

// importamos de environments la imfo  de la conccion a la base de datos
import environment from "../config/environments.js";

//usamos el destructuring para extrael el objeto database 
const { database } = environment

// creamos la conexion a la abse de datos, vamos a crear un grupo de conexiones o pool
const connection = mysql2.createPool({
    host: database.host,
    database: database.name,
    user: database.user,
    password: database.password
});
// exportamos el pool de conecciones para que peuda ser usado en otros archivos
export default connection;


/*
Un pool de conecciones es un conjunto de conexiones 
activas y  reutilizables a la base de  datos
    -Mantiene abiertas varias conexiones
    -las reutiliza para distintas consultas
    -Mejroa el rendimiento y el eficiencia del servidor 
    -controla cuantas coneccione sque pueden utiliarse al msimo tiempoi
    -evita crear y destruir conexiones constantemente
    -reduce la carga de la bbdd
    -Mejora la velocidad y capacidad de respuesta de la app
*/
