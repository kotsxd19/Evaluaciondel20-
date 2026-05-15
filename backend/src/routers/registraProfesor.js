import express from "express"
import registrarProfesorController from "../Controller/registrerProfesController.js"

const router = express.Router();

router.route("/")
.post(registrarProfesorController.registrer)

router.route("/verifyCodeEmail")
.post(registrarProfesorController.verifyCode)

export default router;