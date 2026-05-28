import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Url {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "text" })
    originalUrl!: string;

    @Column({ unique: true })
    shortUrl!: string;

    @Column()
    userEmail!: string;

    @Column({ default: true })
    isActive!: boolean;

    @CreateDateColumn()
    createdAt!: Date;
}
