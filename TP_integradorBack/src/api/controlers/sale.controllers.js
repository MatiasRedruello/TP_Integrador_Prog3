// Importo el modelo de ventas (siempre con extensión .js porque uso ES Modules)
import saleModels from "../models/sale.models.js";

// Controlador para registrar una nueva venta completa (cabecera + detalle de productos)
export const createSale = async (req, res) => {
    try {
        // Extraigo los datos ya parseados por el middleware express.json()
        const { date, total_price, user_name, products } = req.body;

        // Valido que lleguen todos los campos obligatorios y que products sea un array con al menos un ítem
        if (!date || !total_price || !user_name || !Array.isArray(products) || products.length === 0) {
            // Uso return para cortar la ejecución y evitar que siga corriendo el código de abajo
            return res.status(400).json({
                message: "Datos inválidos. Debes enviar date, total_price, user_name y products"
            });
        }

        // Paso 1: Inserto la venta en la tabla sales y desestructuro el resultado
        const [saleResult] = await saleModels.insertNewSale(date, total_price, user_name);

        // Paso 2: Obtengo el ID autoincremental de la venta recién creada
        const saleId = saleResult.insertId;

        // Paso 3: Recorro el array de IDs de productos y los asocio a la venta en product_sales
        for (const productId of products) {
            await saleModels.insertIntoProductSales(productId, saleId);
        }

        // Paso 4: Respondo con código 201 Created y el ID de la venta registrada
        res.status(201).json({
            message: "Venta registrada con éxito",
            saleId: saleId
        });

    } catch (error) {
        console.error("Error creando una venta:", error);
        res.status(500).json({
            message: "Error interno del servidor al crear la venta"
        });
    }
};