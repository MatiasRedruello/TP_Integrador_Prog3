/*=========================
RUTAS DE PRODUCTO
=======================*/
//Herramienta que permite organizar las rutas de una aplicacion en diferentes modulos separandolos segun su funcionalidad
import { Router } from "express";
import { validateId, validateProducts } from "../middlewares/middlewares.js";
import { createProduct, deleteProduct, getActiveProducst, getAllProducts, getProductById, modifyProduct } from "../controlers/products.controllers.js";
const router = Router();

// Get productos activos
router.get("/active",getActiveProducst);

// GET all products-->obetener todos los productos
router.get("/",getAllProducts)// todo lo de SELECT * FROM products

// GET product by id --> obtener producto por id
router.get("/:id", validateId, getProductById)


//POST prodcut --> crear producto

router.post("/",validateProducts,createProduct)


//DELETE

router.delete("/:id", validateId,deleteProduct)

//PUT-->Modificar el producto

router.put("/:id", validateProducts, modifyProduct)


export default router;