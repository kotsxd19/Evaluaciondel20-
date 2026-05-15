import nodemailer from "nodemailer"
import crypto from "crypto"
import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import config from "../congif.js"
import estudianteModel from "../models/estudiantes.js"

const registrarEstudianteController = {};

registrarEstudianteController.registrer = async (req, res) => {
    try{
        const{
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            grade,
            isVerified,
            loginAttempts,
            timeOut
        } = req.body

        const existEstudiantes = await estudianteModel.findOne({email})
        if(existEstudiantes){
            return res.status(400).json({message: "estudiante ya existente"})
        }

        const passwordHash = await bcryptjs.hash(password, 10)

        const newEstudiante = new estudianteModel({
            name,
            lastName,
            email,
            password: passwordHash,
            birthdate,
            phone,
            grade,
            isVerified,
            loginAttempts,
            timeOut
        })

        await newEstudiante.save();

        const verificationCode = crypto.randomBytes(3).toString("hex")

        const tokenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "15m"}
        );

        res.cookie("verificationTokenCookie", tokenCode, {maxAge: 15 * 60 * 1000})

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
            subject: "verification de cuenta",
            text: "Para verificar tu cuenta, utiliza el siguiente codigo: " + verificationCode + " Expira en 15 minutos"
        }

        transporter.sendMail(mailOptions,(error, info) => {
            if(error){
                console.log("error" + error)
                return res.status(500).json({message: "Error"})
            }
            res.status(200).json({message: "Emial send"})
        })

    }catch(error){
        console.error("error" + error)
        return res.status(500).json({message: "Internal server error"})
}
};

registrarEstudianteController.verifyCode = async (req, res) => {
    try{
        const {verificationCode} = req.body
        const token = req.cookies.verificationTokenCookie
        const decoced = jsonwebtoken.verify(token,config.JWT.secret)
        const {email, verificationCode: storedCode} = decoced
        if(verificationCode !== storedCode){
            return res.status(400).json({message: "invalid code"})
        }
        const estudiante = await estudianteModel.findOne({email})
        estudiante.isVerified = true
        await estudiante.save()

        res.clearCookie("verificationTokenCookie")
        res.json({message: "Email verified successfully"})
    }catch(error){
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"})
    }
}

export default registrarEstudianteController;