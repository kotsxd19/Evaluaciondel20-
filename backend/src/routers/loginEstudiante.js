import express from "express"
import loginEstudianteController from "../Controller/LoginEstudianteController.js"

const router = express.Router();

router.route("/")
.post(loginEstudianteController.login)

export default router;