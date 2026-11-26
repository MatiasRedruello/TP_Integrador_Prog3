import connection from "../database/db.js";


// Traigo los productos activos junto con su categoría para poder dividirlos en 2 secciones en el front
const selectActiveProducts = () => {
    const sql = "SELECT id, name, price, image, category FROM products WHERE products.active = 1";
    return connection.query(sql);
}


// Traer todos los productos
const selectAllProducts =  ()=>{
    const sql = "SELECT id, name, price, image FROM products"
    return   connection.query(sql);
}

//Traer producto por id
// Traigo un producto por su id incluyendo categoría y estado activo para poder mostrarlo y editarlo
const selectProductById = (id) => {
    // Gracias a ? (placeholders) nuestra consulta es más segura
    const sql = "SELECT id, name, price, image, category, active FROM products WHERE products.id = ?";
    return connection.query(sql, [id]);
}

//Crear nuevo producto
const insertNewProduct =  (name, image, category, price) =>{
    const sql = "INSERT INTO products (name, image, category, price) VALUES(?, ?, ?, ?)"
    return  connection.query(sql,[name,image,category,price]);
}
// Actualizar producto
export const updateProduct = async (name, image, price, category, active, id) => {
    const sql = "UPDATE products SET name = ?, image = ?, price = ?, category = ?, active = ? WHERE id = ?";
    
    // El orden del array coincide EXACTAMENTE con los ? de la consulta SQL
    return connection.query(sql, [name, image, price, category, active, id]);
};

//Eliminar Producto

const deleteProduct =  (id) =>{
    const sql = `DELETE FROM products  WHERE id = ?`;
    return  connection.query(sql,[id])
        

}

export default {
    selectAllProducts,
    selectProductById,
    insertNewProduct,
    updateProduct,
    deleteProduct,
    selectActiveProducts
}