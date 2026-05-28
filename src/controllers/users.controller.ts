import { Request, Response } from "express";
import { User } from "../models/user.model";

let users: User[] = [
    {
        id: 1,
        email: "alice@example.com",
        password: "secret123",
        name: "Alice",
        birthDate: "1990-05-15",
    },
    {
        id: 2,
        email: "bob@example.com",
        password: "secret456",
        name: "Bob",
        birthDate: "1985-11-20",
    },
];

let nextId = 3;

export const getUsers = (req: Request, res: Response): void => {
    res.status(200).json(users);
};

export const getUserById = (req: Request, res: Response): void => {
    const user = users.find((u) => u.id === parseInt(req.params.id as string));
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    res.status(200).json(user);
};

export const createUser = (req: Request, res: Response): void => {
    const { email, password, name, birthDate } = req.body;
    if (!email || !password || !name || !birthDate) {
        res.status(400).json({ message: "email, password, name and birthDate are required" });
        return;
    }
    const newUser: User = { id: nextId++, email, password, name, birthDate };
    users.push(newUser);
    res.status(201).json(newUser);
};

export const updateUser = (req: Request, res: Response): void => {
    const index = users.findIndex((u) => u.id === parseInt(req.params.id as string));
    if (index === -1) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    const { email, password, name, birthDate } = req.body;
    if (!email || !password || !name || !birthDate) {
        res.status(400).json({ message: "email, password, name and birthDate are required" });
        return;
    }
    users[index] = { ...users[index], email, password, name, birthDate };
    res.status(200).json(users[index]);
};

export const deleteUser = (req: Request, res: Response): void => {
    const index = users.findIndex((u) => u.id === parseInt(req.params.id as string));
    if (index === -1) {
        res.status(404).json({ message: "User not found" });
        return;
    }
    const deleted = users.splice(index, 1)[0];
    res.status(200).json({ message: "User deleted", user: deleted });
};
