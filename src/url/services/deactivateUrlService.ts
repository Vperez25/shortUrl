import { Url } from "../../db/entity/Url";
import { ServiceWithProps } from "../../utils/types";
import UrlDAL from "../DAL/UrlDAL";
import { SafeUrl, UrlIdDTO } from "../types/Url";

const deactivateUrlService: ServiceWithProps<SafeUrl, UrlIdDTO> = async ({ id }) => {
    const url = await UrlDAL.findById(id);

    if (!url) {
        return { message: "URL not found", status: 404 };
    }

    if (!url.isActive) {
        return { message: "URL is already inactive", status: 400 };
    }

    url.isActive = false;

    let savedUrl: Url;
    try {
        savedUrl = await UrlDAL.save(url);
    } catch (error) {
        return { message: "Error deactivating URL", status: 500 };
    }

    return { message: "URL deactivated", status: 200, data: savedUrl };
};

export default deactivateUrlService;
