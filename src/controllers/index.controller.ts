import { Request, Response } from "express";

export const getHome = (req: Request, res: Response): void => {
    res.status(200).json({ message: "Hello World" });
};

export const postHome = (req: Request, res: Response): void => {
    res.status(200).json({ message: "POST message received" });
};
