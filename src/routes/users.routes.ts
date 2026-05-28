import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware";
import tokenMiddleware from "../middlewares/token.middleware";
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} from "../controllers/users.controller";

const router = Router();

router.use(authMiddleware);

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", tokenMiddleware, createUser);
router.put("/:id", tokenMiddleware, updateUser);
router.delete("/:id", tokenMiddleware, deleteUser);

export default router;
