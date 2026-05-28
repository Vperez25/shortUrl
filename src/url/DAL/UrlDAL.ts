import { AppDataSource } from "../../db/data-source";
import { Url } from "../../db/entity/Url";

const repo = () => AppDataSource.getRepository(Url);

const UrlDAL = {
    create: (data: Partial<Url>): Url => repo().create(data),
    save: async (url: Url): Promise<Url> => repo().save(url),
    findByShortUrl: async (shortUrl: string): Promise<Url | null> =>
        repo().findOne({ where: { shortUrl } }),
    findById: async (id: number): Promise<Url | null> =>
        repo().findOne({ where: { id } }),
};

export default UrlDAL;
