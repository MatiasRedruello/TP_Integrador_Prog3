import { Router } from "express";
import { vistaConsultar, vistaCrear, vistaEliminar, vistaModificar, vistaProductos } from "../controlers/view.controllers.js";
import { requireLogin } from "../middlewares/middlewares.js";
const router = Router();


//renderizamos /views/index.ejs
router.get("/principal", requireLogin, vistaProductos);

router.get("/consultar", requireLogin, vistaConsultar);

router.get("/modificar",requireLogin, vistaModificar);

router.get("/crear",requireLogin, vistaCrear);

router.get("/eliminar",requireLogin, vistaEliminar)

export default router;