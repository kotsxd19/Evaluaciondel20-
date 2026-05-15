import express from "express"
import categoriaTareasController from "../Controller/categoriaTareaController.js"

const router = express.Router();

router.route("/")
.get(categoriaTareasController.getCategoriaTarea)
.post(categoriaTareasController.postCategoriaTarea)

router.route("/:id")
.put(categoriaTareasController.updateCategoriaTarea)
.delete(categoriaTareasController.deleteCategoriaTarea)

export default router;