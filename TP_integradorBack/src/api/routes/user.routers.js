/*=========================
RUTAS DE USUARIO
=======================*/


import { Router } from "express";
import { logingUserAdmin, logoutUserAdmin, vistaLogin } from "../controlers/auth.controllers.js";
import { createUserAdmin } from "../controlers/user.controles.js";
const router = Router();


router.post("/", createUserAdmin)



export default router;