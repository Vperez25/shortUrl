import { Request, Response, NextFunction } from "express";

const tokenMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers["token"];
    if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
        res.status(401).json({ message: "Invalid token" });
        return;
    }
    next();
};

export default tokenMiddleware;
