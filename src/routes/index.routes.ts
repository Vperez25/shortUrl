import { Router } from "express";
import { getHome, postHome } from "../controllers/index.controller";
import authMiddleware from "../middlewares/auth.middleware";

const router = Router();

router.get("/", getHome);
router.post("/", authMiddleware, postHome);

export default router;
