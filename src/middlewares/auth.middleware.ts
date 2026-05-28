import { Request, Response, NextFunction } from "express";

const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    if (authHeader !== "fha5HpDXSXSjKU0QCbdXiz1a") {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }
    next();
};

export default authMiddleware;
