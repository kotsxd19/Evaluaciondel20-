import express from "express"
import logoutController from "../Controller/Logout.js"

const router = express.Router();

router.route("/")
.post(logoutController.logout)

export default router;