/*=========================
CONTROLADORES DE USUARIO
=======================*/

import userModels from "../models/user.models.js";
import bcrypt from "bcrypt";

export const createUserAdmin = async (req,res) =>{
    try {
        
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.render("post",{
                title: "Crear",
                error: "Todos los campos son obligatorios"
            })
        }

        //indicamos las rondas de sal (cantidad de veces que aleatorizamos los caracteres)
        const saltRounds = 10;
        const hashedPassword =  await bcrypt.hash(password, saltRounds);

        const [rows] = await userModels.createAdminUser(name, email, hashedPassword);


        return res.render("post",{
            title: "Crear",
            exito: "Usuario creado"
        });

    } catch (error) {
        console.error("Error en la creacion de usuarios:", error);
        res.status(500).json({
            message: "Error interno del servidor al crear usuario"
        });
    }
}