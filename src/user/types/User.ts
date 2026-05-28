export interface CreateUserDTO {
    email: string;
    password: string;
    name: string;
    birthDate: string;
}

export interface LoginDTO {
    email: string;
    password: string;
}

export interface VerifyUserDTO {
    email: string;
    code: string;
}

export interface SafeUser {
    id: number;
    email: string;
    name: string;
    birthDate: string;
    isVerified: boolean;
}
