import { AppDataSource } from "../../db/data-source";
import { User } from "../../db/entity/User";

const repo = () => AppDataSource.getRepository(User);

const UserDAL = {
    create: (data: Partial<User>): User => repo().create(data),
    save: async (user: User): Promise<User> => repo().save(user),
    findByEmail: async (email: string): Promise<User | null> =>
        repo().findOne({ where: { email } }),
    findById: async (id: number): Promise<User | null> =>
        repo().findOne({ where: { id } }),
};

export default UserDAL;
