import { randomBytes } from "crypto";

export const generateShortUrl = (): string => {
    return randomBytes(4).toString("hex");
};
