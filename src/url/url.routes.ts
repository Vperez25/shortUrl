import { Router, Request, Response } from "express";
import registerUrlService from "./services/registerUrlService";
import getUrlService from "./services/getUrlService";
import deactivateUrlService from "./services/deactivateUrlService";
import activateUrlService from "./services/activateUrlService";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
    const result = await registerUrlService(req.body);
    res.status(result.status).json(result);
});

router.get("/:shortUrl", async (req: Request, res: Response) => {
    const result = await getUrlService({ shortUrl: req.params.shortUrl as string });
    if (result.status === 200 && result.data) {
        res.redirect(302, result.data);
        return;
    }
    res.status(result.status).json(result);
});

router.patch("/:id/deactivate", async (req: Request, res: Response) => {
    const result = await deactivateUrlService({ id: parseInt(req.params.id as string) });
    res.status(result.status).json(result);
});

router.patch("/:id/activate", async (req: Request, res: Response) => {
    const result = await activateUrlService({ id: parseInt(req.params.id as string) });
    res.status(result.status).json(result);
});

export default router;
