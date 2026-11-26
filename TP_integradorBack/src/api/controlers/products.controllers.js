/*===============
CONTROLADORES DE  PPRDUCTOS:
-Es el controlador de la API REST de productos. 
-Su función es gestionar exclusivamente la lógica de peticiones (req) y respuestas (res) del CRUD de productos: 
    *Recibe los datos que llegan desde el cliente (ya validados por los middlewares)
    *Le delega las consultas SQL al modelo
    *Evalúa qué devolvió la base de datos 
    *Responde con el código de estado HTTP y el JSON correspondiente
============== */

// Importo el modelo de productos (siempre con extensión .js porque uso ES Modules)
import productModels from "../models/product.models.js";

// GET /api/products/active -> Traigo solo los productos activos (active = 1) para el catálogo del cliente
export const getActiveProducst = async (req, res) => {
    try {
        // Llamo al modelo, espero que se resuelva la promesa y desestructuro [rows] (el array de registros)
        const [rows] = await productModels.selectActiveProducts();
        // Puedo descomentar console.table(rows) si quiero ver en consola la tabla que trae MySQL
        // console.table(rows);

        // Si no hay ningún producto activo cargado, corto con return y devuelvo 404
        if (rows.length === 0) {
            return res.status(404).json({
                message: "No hay productos activos"
            });
        }

        // Si encontré productos activos, respondo 200 OK enviándolos dentro de la clave payload
        res.status(200).json({
            payload: rows
        });

    } catch (error) {
        // Si la promesa pasa a rejected (ej. falla la consulta SQL), logueo el error real en consola y mando un 500 genérico
        console.log("Error Obteniendo productos activos ", error);
        res.status(500).json({
            message: "Error interno del servidor al obtener productos activos"
        });
    }
};

// GET /api/products -> Traigo todos los productos (activos e inactivos)
export const getAllProducts = async (req, res) => {
    try {
        // MySQL2 devuelve un array de 2 posiciones: [filas, metadatos_de_tablas]; desestructuro ambos
        const [rows, tables] = await productModels.selectAllProducts();

        // Si la tabla está vacía, corto la ejecución con return y respondo 404
        if (rows.length === 0) {
            return res.status(404).json({
                message: "No se encontraron productos"
            });
        }

        // Devuelvo únicamente rows (nunca tables) para no exponer la estructura interna de la base
        res.status(200).json({
            payload: rows
        });

    } catch (error) {
        console.error("Error obteniendo productos:", error);
        res.status(500).json({
            message: "Error interno del servidor al obtener productos"
        });
    }
};

// GET /api/products/:id -> Busco un producto puntual por su ID
export const getProductById = async (req, res) => {
    try {
        // Uso req.id porque el middleware validateId ya validó el parámetro y lo guardó convertido a número en req
        const [rows] = await productModels.selectProductById(req.id);
        console.log(rows);

        // Si el ID es válido pero no existe en la base de datos, devuelvo 404
        if (rows.length === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id ${req.id}`
            });
        }

        // Devuelvo el producto encontrado dentro de payload
        res.status(200).json({
            payload: rows
        });

    } catch (error) {
        console.error("Error obteniendo producto por id:", error);
        res.status(500).json({
            message: "Error interno del servidor al obtener productos por id"
        });
    }
};

// POST /api/products -> Creo un nuevo producto en la base de datos
export const createProduct = async (req, res) => {
    try {
        // Extraigo los campos de req.body (llegan como objeto gracias a express.json() y ya pasaron por validateProducts)
        const { category, image, name, price } = req.body;

        // Le mando los datos al modelo para ejecutar el INSERT y guardo el resultado
        const [rows] = await productModels.insertNewProduct(name, image, category, price);

        // Respondo con 201 Created y devuelvo el ID autoincremental generado por MySQL (rows.insertId)
        res.status(201).json({
            message: "Producto creado con exito",
            productId: rows.insertId
        });

    } catch (error) {
        console.error("Error creando producto:", error);
        res.status(500).json({
            message: "Error creando producto"
        });
    }
};

// DELETE /api/products/:id -> Elimino un producto de la base de datos por su ID
export const deleteProduct = async (req, res) => {
    try {
        // Llamo al modelo pasándole req.id (ya validado por validateId) y guardo el objeto resultado de MySQL
        const [result] = await productModels.deleteProduct(req.id);

        // Si affectedRows es 0, el ID no existía en la tabla, así que corto con un 404
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id ${req.id}`
            });
        }

        // Si se borró correctamente (affectedRows > 0), confirmo con 200 OK
        res.status(200).json({
            message: `Producto con id: ${req.id} eliminado correctamente`
        });

    } catch (error) {
        console.error("Error eliminando producto:", error);
        res.status(500).json({
            message: "Error interno al eliminar producto"
        });
    }
};

// PUT /api/products/:id -> Modifico los datos o el estado activo/inactivo de un producto existente
export const modifyProduct = async (req, res) => {
    try {
        // Extraigo los campos enviados desde el formulario de edición (put.js)
        const { name, image, price, category, active } = req.body;
        // Tomo el ID desde los parámetros de la URL
        const id = req.params.id;

        // Convierto active a número (1 o 0) porque desde el <select> del formulario llega como string ("1" o "0")
        const activeNum = Number(active);

        // Llamo al modelo para ejecutar el UPDATE y guardo el objeto de información que devuelve MySQL
        const [result] = await productModels.updateProduct(name, image, price, category, activeNum, id);

        console.log("Resultado del update:", result);

        // Si affectedRows es 0, ningún registro coincidió con ese ID -> 404 Not Found
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "No se encontró el producto con ese ID"
            });
        }

        // Si el producto existe pero ningún valor cambió respecto a lo que ya estaba guardado, devuelvo 400 para que el front lo pinte en rojo
        if (result.changedRows === 0) {
            return res.status(400).json({
                message: "Los datos enviados son iguales a los actuales, no se realizaron cambios"
            });
        }

        // Si se actualizó al menos un campo, respondo 200 OK
        res.status(200).json({
            message: "Producto actualizado correctamente"
        });

    } catch (error) {
        // Logueo el error técnico solo en el servidor y devuelvo un mensaje genérico al cliente
        console.error("Error actualizando productos en el controlador:", error);
        res.status(500).json({
            message: "Error interno al modificar productos"
        });
    }
};