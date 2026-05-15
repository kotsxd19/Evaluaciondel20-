import express from "express"
import tareasController from "../Controller/tareasController.js"

const router = express.Router();

router.route("/")
.get(tareasController.getTarea)
.post(tareasController.postTarea)

router.route("/:id")
.put(tareasController.updateTarea)
.delete(tareasController.deleteTarea)

export default router;