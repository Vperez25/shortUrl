import { comparePassword } from "../../utils/password";
import { ServiceWithProps } from "../../utils/types";
import UserDAL from "../DAL/UserDAL";
import { LoginDTO, SafeUser } from "../types/User";

const loginService: ServiceWithProps<SafeUser, LoginDTO> = async ({ email, password }) => {
    const user = await UserDAL.findByEmail(email);
    if (!user) {
        return { message: "Invalid credentials", status: 401 };
    }

    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
        return { message: "Invalid credentials", status: 401 };
    }

    if (!user.isVerified) {
        return { message: "Account not verified", status: 403 };
    }

    const { password: _, verificationCode: __, ...safeUser } = user;

    return {
        message: "User is valid",
        status: 200,
        data: safeUser,
    };
};

export default loginService;
