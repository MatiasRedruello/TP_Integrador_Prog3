/*=========================
RUTAS DE AUTENTICACION
=======================*/

import { Router } from "express";
import { logingUserAdmin, logoutUserAdmin, vistaLogin } from "../controlers/auth.controllers.js";
const router = Router();


router.get("/",vistaLogin);



//Vista del login

router.get("/login",vistaLogin);



//funcionalidad login
router.post("/login", logingUserAdmin);

//funcionalidad logout
router.post("/logout", logoutUserAdmin);

export default router;