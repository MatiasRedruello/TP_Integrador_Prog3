// Importo el pool de conexiones a MySQL en modo promesas
import connection from "../database/db.js";

// Inserto la cabecera de la venta en la tabla sales y retorno la promesa
const insertNewSale = (date, total_price, user_name) => {
    const sql = "INSERT INTO sales (date, total_price, user_name) VALUES (?, ?, ?)";
    return connection.query(sql, [date, total_price, user_name]);
};

// Inserto cada relación producto-venta en la tabla intermedia product_sales
const insertIntoProductSales = (product_id, sale_id) => {
    const sql = "INSERT INTO product_sales (product_id, sale_id) VALUES (?, ?)";
    return connection.query(sql, [product_id, sale_id]);
};

// Exporto ambas funciones para usarlas desde el controlador de ventas
export default {
    insertNewSale,
    insertIntoProductSales
};