export interface RegisterUrlDTO {
    email: string;
    originalUrl: string;
}

export interface GetUrlDTO {
    shortUrl: string;
}

export interface UrlIdDTO {
    id: number;
}

export interface SafeUrl {
    id: number;
    originalUrl: string;
    shortUrl: string;
    userEmail: string;
    isActive: boolean;
    createdAt: Date;
}
