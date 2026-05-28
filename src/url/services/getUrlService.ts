import { ServiceWithProps } from "../../utils/types";
import UrlDAL from "../DAL/UrlDAL";
import { GetUrlDTO } from "../types/Url";

const getUrlService: ServiceWithProps<string, GetUrlDTO> = async ({ shortUrl }) => {
    const url = await UrlDAL.findByShortUrl(shortUrl);

    if (!url) {
        return { message: "URL not found", status: 404 };
    }

    if (!url.isActive) {
        return { message: "URL is not active", status: 410 };
    }

    return {
        message: "URL found",
        status: 200,
        data: url.originalUrl,
    };
};

export default getUrlService;
