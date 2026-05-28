import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./db/data-source";
import userRoutes from "./user/user.routes";
import urlRoutes from "./url/url.routes";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/user", userRoutes);
app.use("/url", urlRoutes);

AppDataSource.initialize()
    .then(() => {
        console.log("Database connected");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection error:", error);
    });
