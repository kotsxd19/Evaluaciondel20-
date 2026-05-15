import express from "express"
import materiasController from "../Controller/materiasController.js"

const router = express.Router();

router.route("/")
.get(materiasController.getMateria)
.post(materiasController.postMateria)

router.route("/:id")
.put(materiasController.updateMateria)
.delete(materiasController.deleteMateria)

export default router;