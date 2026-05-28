import { randomInt } from "crypto";
import { User } from "../../db/entity/User";
import { generatePasswordHash } from "../../utils/password";
import { ServiceWithProps } from "../../utils/types";
import UserDAL from "../DAL/UserDAL";
import { CreateUserDTO, SafeUser } from "../types/User";

const createUserService: ServiceWithProps<SafeUser & { verificationCode: string }, CreateUserDTO> = async (userPayload) => {
    const existing = await UserDAL.findByEmail(userPayload.email);
    if (existing) {
        return { message: "Email already exists", status: 400 };
    }

    const encryptedPassword = await generatePasswordHash(userPayload.password);
    const verificationCode = String(randomInt(100000, 999999));

    const user = UserDAL.create({
        email: userPayload.email,
        password: encryptedPassword,
        name: userPayload.name,
        birthDate: userPayload.birthDate,
        isVerified: false,
        verificationCode,
    });

    let savedUser: User;
    try {
        savedUser = await UserDAL.save(user);
    } catch (error) {
        console.error("Error saving user:", error);
        return { message: "Error creating user", status: 500 };
    }

    const { password: _, verificationCode: code, ...safeUser } = savedUser;

    return {
        message: "User created successfully",
        status: 201,
        data: { ...safeUser, verificationCode: code! },
    };
};

export default createUserService;
