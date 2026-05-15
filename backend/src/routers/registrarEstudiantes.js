import express from "express"
import registrarEstudianteController from "../Controller/registrarEstudianteController.js"

const router = express.Router();

router.route("/")
.post(registrarEstudianteController.registrer)

router.route("/verifyCodeEmail")
.post(registrarEstudianteController.verifyCode)

export default router;