import bcryptjs from "bcryptjs"
import jsonwebtoken from "jsonwebtoken"

import estudiantesModel from "../models/estudiantes.js"

import {config} from "../congif.js"

const loginEstudianteController = {}

loginEstudianteController.login = async (req, res) => {
    try{
        const {email, password} = req.body
        const userFound = await estudiantesModel.findOne({email})
        if(!userFound){
            return res.status(404).json({message: "Estudiante no encontrado"})
        }
        if(userFound.timeOut && userFound.timeOut > Date.now()){
            return res.status(403).json({message: "Cuenta bloqueada"})
        }
        const isMatch = await bcryptjs.compare(password, userFound.password)
        if(!isMatch){
            userFound.loginAttempts = (userFound.loginAttempts || 0) + 1
            if(userFound.loginAttempts >= 5){
                userFound.timeOut = Datenow() + 15 * 60 * 1000;
                await userFound.save();
                return res.status(403).json({message: "cuenta bloqueada"})
            }
            await userFound.save();
            return res.status(403).json({message: "Contraseña incorrecta"})
        }

        const token = jsonwebtoken.sign(
            {id: userFound._id, userType: "Estudiante"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )

        res.cookie("authCookie",token);
        return res.status(200).json({message: "login exitoso"})
    }catch(error){
        console.log("error" + error)
        return res.status(500).json({message: "Internal error"})
    }
}

export default loginEstudianteController;