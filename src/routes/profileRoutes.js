import { Router } from "express";

const router = Router();
import profileController from "../controllers/profileController.js";

router.get("/me", profileController);

export default router;
