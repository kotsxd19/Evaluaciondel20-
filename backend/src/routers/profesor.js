import express from "express"
import profesorController from "../Controller/profesController.js"

const router = express.Router();

router.route("/")
.get(profesorController.getProfesor)

router.route("/:id")
.put(profesorController.updateProfesor)
.delete(profesorController.deleteProfesor)

export default router;