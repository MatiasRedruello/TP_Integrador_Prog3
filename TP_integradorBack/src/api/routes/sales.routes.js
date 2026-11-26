// Importo Router de Express y el controlador de ventas
import { Router } from "express";
import { createSale } from "../controlers/sale.controllers.js";

const router = Router();

// Defino el endpoint POST / para crear una venta (se monta bajo /api/sales)
router.post("/", createSale);

export default router;