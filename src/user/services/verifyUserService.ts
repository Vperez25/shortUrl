import { User } from "../../db/entity/User";
import { ServiceWithProps } from "../../utils/types";
import UserDAL from "../DAL/UserDAL";
import { SafeUser, VerifyUserDTO } from "../types/User";

const verifyUserService: ServiceWithProps<SafeUser, VerifyUserDTO> = async ({ email, code }) => {
    const user = await UserDAL.findByEmail(email);
    if (!user) {
        return { message: "User not found", status: 404 };
    }

    if (user.verificationCode !== code) {
        return { message: "Invalid verification code", status: 400 };
    }

    user.isVerified = true;
    user.verificationCode = null;

    let savedUser: User;
    try {
        savedUser = await UserDAL.save(user);
    } catch (error) {
        return { message: "Error verifying user", status: 500 };
    }

    const { password: _, verificationCode: __, ...safeUser } = savedUser;

    return {
        message: "User verified successfully",
        status: 200,
        data: safeUser,
    };
};

export default verifyUserService;
