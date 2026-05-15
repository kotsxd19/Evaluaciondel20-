import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import crypto, {verify} from "crypto"
import nodemailer from "nodemailer"

import {config} from "../congif.js"

import EstudianteModal from "../models/estudiantes.js"

const recoveryPasswordController = {};

recoveryPasswordController.requestCode = async (req, res) => {
    try{
        const {email} = req.body
        const userFound = await EstudianteModal.findOne({email})
        if(!userFound){
            return res.status(400).json({message: "usuario no encontrado"})
        }
        const randomCode = crypto.randomBytes(3).toString("hex")
        const token =jsonwebtoken.sign(
            {email,randomCode,userType: "Estudiante", verified: false},
            config.JWT.secret,
            {expiresIn: "15m"}
        )

        res.cookie("recoveryCookie", token, {maxAge: 15 * 60 * 1000})

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Codigo de recuperacion de contraseña",
            text: "El codigo vence en 15 minutos " + randomCode
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                return res.status(500).json({message: "Error al enviar correo"})
            }
        })

        return res.status(200).json({message: "email enviado"})
    }catch(error){
    return res.status(500).json({message: "Internal server error"})
    }
}

recoveryPasswordController.verifyCode = async (req,res) =>{
    try{
        const {code} = req.body;
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        if(code !== decoded.randomCode){
            return res.status(400).json({message: "codigo invalido"})
        }
        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "Estudiante", verified: true},
            config.JWT.secret,
            {expiresIn: "15m"}
        )

        res.cookie("recoveryCookie", newToken, {maxAge: 15 * 60 * 1000})
        return res.status(200).json({message: "Code varified successfully"})
    }catch(error){
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

recoveryPasswordController.newPassword = async (req, res) => {
    try{
        const {newPassword, confirmNewPassword} = req.body
        if(newPassword !== confirmNewPassword){
            return res.status(400).json({message: "la contraseña no son iguales"})
        }

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        if(!decoded.verified){
            return res.status(400).json({message: "code not verified"})
        }

        const passwordHash = await bcryptjs.hash(newPassword,10)
        await EstudianteModal.findOneAndUpdate(
            {email: decoded.email},
            {password: passwordHash},
            {new: true}
        )

        res.clearCookie("recoveryCookie")
        return res.status(200).json({message: "contraseña actualizada"})
    }catch(error){
    console.log("error" + error)
    return res.status(500).json({message: "internal error"})
    }
}

export default recoveryPasswordController