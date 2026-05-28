import { Url } from "../../db/entity/Url";
import { ServiceWithProps } from "../../utils/types";
import UrlDAL from "../DAL/UrlDAL";
import { SafeUrl, UrlIdDTO } from "../types/Url";

const activateUrlService: ServiceWithProps<SafeUrl, UrlIdDTO> = async ({ id }) => {
    const url = await UrlDAL.findById(id);

    if (!url) {
        return { message: "URL not found", status: 404 };
    }

    if (url.isActive) {
        return { message: "URL is already active", status: 400 };
    }

    url.isActive = true;

    let savedUrl: Url;
    try {
        savedUrl = await UrlDAL.save(url);
    } catch (error) {
        return { message: "Error activating URL", status: 500 };
    }

    return { message: "URL activated", status: 200, data: savedUrl };
};

export default activateUrlService;
