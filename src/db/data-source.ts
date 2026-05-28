import "reflect-metadata";
import { DataSource } from "typeorm";
import { join } from "node:path";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "127.0.0.1",
    port: 3306,
    username: "root",
    password: "",
    database: "short_url",
    synchronize: true,
    logging: true,
    entities: [join(__dirname, "entity", "**", "*.{ts,js}")],
    migrations: [],
    subscribers: [],
});
