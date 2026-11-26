/*
-Es el archivo puente de configuración del Backend. 
-Su función es leer las variables sensibles guardadas en el archivo oculto .env mediante la librería dotenv,
cargarlas en la memoria de Node (process.env) y exportarlas ordenadas en un objeto limpio para que el resto del 
proyecto las consuma sin tener que hardcodear.
*/
// Importo el módulo dotenv para poder leer las variables de entorno desde el archivo .env
import dotenv from "dotenv";

// Ejecuto config() para cargar esas variables dentro del objeto global process.env de Node
dotenv.config();

// Exporto un objeto ordenado con toda la configuración para no hardcodear datos sensibles en el código
export default {
    // Puerto en el que va a escuchar el servidor Express (lo uso en index.js)
    port: process.env.PORT,

    // Credenciales de conexión a MySQL (las importo en src/api/database/db.js)
    database: {
        host: process.env.DB_HOST,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    },

    // Clave secreta para firmar la cookie de express-session (la uso en index.js)
    session_key: process.env.SESSION_KEY
};