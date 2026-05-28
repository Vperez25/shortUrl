import { Url } from "../../db/entity/Url";
import { generateShortUrl } from "../../utils/hash";
import { ServiceWithProps } from "../../utils/types";
import UrlDAL from "../DAL/UrlDAL";
import { RegisterUrlDTO, SafeUrl } from "../types/Url";

const registerUrlService: ServiceWithProps<SafeUrl, RegisterUrlDTO> = async ({ email, originalUrl }) => {
    let shortUrl: string;
    let exists: Url | null;

    do {
        shortUrl = generateShortUrl();
        exists = await UrlDAL.findByShortUrl(shortUrl);
    } while (exists);

    const url = UrlDAL.create({ originalUrl, shortUrl, userEmail: email, isActive: true });

    let savedUrl: Url;
    try {
        savedUrl = await UrlDAL.save(url);
    } catch (error) {
        console.error("Error saving URL:", error);
        return { message: "Error registering URL", status: 500 };
    }

    return {
        message: "URL registered successfully",
        status: 201,
        data: savedUrl,
    };
};

export default registerUrlService;
