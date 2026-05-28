import { Router, Request, Response } from "express";
import createUserService from "./services/createUserService";
import loginService from "./services/loginService";
import verifyUserService from "./services/verifyUserService";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
    const result = await createUserService(req.body);
    res.status(result.status).json(result);
});

router.post("/login", async (req: Request, res: Response) => {
    const result = await loginService(req.body);
    res.status(result.status).json(result);
});

router.post("/verify", async (req: Request, res: Response) => {
    const result = await verifyUserService(req.body);
    res.status(result.status).json(result);
});

export default router;
