import express from "express"
import recoveryPasswordProfesorController from "../Controller/RecuperarContraseñaProfesoresController.js"

const router = express.Router();

router.route("/requestCode")
.post(recoveryPasswordProfesorController.requestCode)

router.route("/verifyCode")
.post(recoveryPasswordProfesorController.verifyCode)

router.route("/newPassword")
.post(recoveryPasswordProfesorController.newPassword)

export default router;