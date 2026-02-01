import { User } from "../domain/User.entity";
import { UserRepository } from "../infrastructure/UserRepository";
import { CreateUserDto } from "./dtos/CreateUser.dto";
import bcrypt from 'bcryptjs';
import { UpdateUserDto } from "./dtos/UpdateUserDto";
import { LoginUserDto } from "./dtos/LoginUserDto";
import { RolePermissions } from "../../../core/security/role-permissions";
import { generateAccessToken, generateRefreshToken } from "../../../core/security/jwt";
import { Role } from "../../../core/security/roles";
import { Request } from "express";
import jwt from 'jsonwebtoken';
import { env } from "../../../config/env";

export class UserService {

    constructor(private readonly userRepo: UserRepository) {

    }



    async createUser(dto: CreateUserDto, currentUser: any): Promise<User> {
        const existing = await this.userRepo.findByEmail(dto.email);
        if (existing) throw new Error('User already exists');

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(dto.password, salt);

        const user = this.userRepo.create({
            ...dto,
            password: hashedPassword,
            role: Role.EMPLOYEE
        });

        if (dto.role && currentUser.role === Role.ADMIN) {
            user.role = dto.role;
        }
        return this.userRepo.save(user);
    }




    async getUserById(id: string): Promise<User> {
        const user = await this.userRepo.findById(id);
        if (!user) throw new Error('User not found');
        return user;
    }





    async listUsers(): Promise<User[]> {
        return this.userRepo.findAll();
    }





    async deactivateUser(id: string): Promise<void> {
        const user = await this.getUserById(id);
        user.isActive = false;
        await this.userRepo.save(user);
    }




    async updateUser(id: string, dto: UpdateUserDto) {
        const user = await this.userRepo.findById(id);

        if (!user) {
            const err = new Error(`User with id ${id} not found`);
            (err as any).statusCode = 404;
            throw err;
        }

        if (dto.email && dto.email !== user.email) {
            user.email = dto.email;
        }

        if (dto.firstName && dto.firstName !== user.firstname) {
            user.firstname = dto.firstName;
        }

        if (dto.lastName && dto.lastName !== user.lastname) {
            user.lastname = dto.lastName;
        }

        if (dto.password) {
            const isSamePassword = await bcrypt.compare(dto.password, user.password);

            if (!isSamePassword) {
                user.password = await bcrypt.hash(dto.password, 10);
            }
        }

        return this.userRepo.save(user);
    }




    async loginUser(dto: LoginUserDto) {
        const user = await this.userRepo.findByEmail(dto.email);

        if (!user) {
            const err = new Error(`Invalid email or password`);
            (err as any).statusCode = 401;
            throw err;
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password);

        if (!isPasswordValid) {
            const err = new Error('Invalid email or password');
            (err as any).statusCode = 401;
            throw err;
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            permissions: RolePermissions[user.role]
        };

        console.log(`Payload ${JSON.stringify(payload)}`);

        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        console.log(`Access token --> ${accessToken}`);
        console.log(`refresh token --> ${refreshToken}`);

        return {
            accessToken: accessToken,
            refreshToken: refreshToken
        };

    }




    async aboutMe(req: Request) {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const err = new Error('Invalid token');
            (err as any).statusCode = 401;
            throw err;
        }

        const token = authHeader.split(' ')[1];

        try {
            const decoded = jwt.verify(token, env.jwt.accessSecret);
            (req as any).user = decoded;
            return decoded;
        } catch (error) {
            const err = new Error('Invalid token');
            (err as any).statusCode = 401;
            throw err;
        }
    }




}