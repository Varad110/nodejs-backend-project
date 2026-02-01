import { Router } from "express";
import { healthCheck } from "../controllers/healtCheck.controllers.js";

const router = Router();

router.route("/").get(healthCheck);

export default router;
