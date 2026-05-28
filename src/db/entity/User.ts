import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column()
    name!: string;

    @Column()
    birthDate!: string;

    @Column({ default: false })
    isVerified!: boolean;

    @Column({ nullable: true, type: "varchar" })
    verificationCode!: string | null;

    @CreateDateColumn()
    createdAt!: Date;
}
