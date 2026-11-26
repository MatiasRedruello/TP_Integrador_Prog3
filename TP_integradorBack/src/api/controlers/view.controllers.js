/*===============
CONTROLADORES DE  PRODUCTO
============== */
import productModels from "../models/product.models.js";


export const vistaProductos = async (req,res) =>{
    const [rows] = await productModels.selectAllProducts();
    
    res.render("index",{
        title: "Dashboard principal",
        products: rows
    });
}

export const vistaConsultar = (req,res) =>{
    res.render("get",{
        title: "Consultar producto"
    });
}

export const vistaModificar = (req,res) =>{
    res.render("put",{
        title: "Modificar producto"
    })
}

export const vistaCrear = (req,res) =>{
    res.render("post",{
        title: "Crear producto"
    })
}

export const vistaEliminar = (req,res) =>{
    res.render("delete",{
        title: "Eliminar producto"
    })
}