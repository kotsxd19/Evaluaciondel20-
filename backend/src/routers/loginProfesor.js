import express from "express"
import loginProfesorController from "../Controller/LoginProfesorController.js"

const router = express.Router();

router.route("/")
.post(loginProfesorController.login)

export default router;