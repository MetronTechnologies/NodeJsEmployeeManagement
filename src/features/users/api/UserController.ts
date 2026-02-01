import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../../../config/database";
import { UserService } from "../application/UserService";
import { User } from "../domain/User.entity";
import { UserRepository } from "../infrastructure/UserRepository";
import { ApiResponse } from "../../../core/utils/ApiResponse";
import { asyncHandler } from "../../../api/middlewares/asyncHandler";

export class UserController {

    private readonly service: UserService;

    constructor() {
        const repo = new UserRepository(
            AppDataSource.getRepository(User)
        );
        this.service = new UserService(repo);
    }


    create = asyncHandler(
        async (req, res) => {
            const user = await this.service.createUser(req.body, (req as any).user);
            res.locals.data = user;
            res.json(
                ApiResponse.success(user, 'User created successfully')
            );
        }
    );


    getById = asyncHandler(
        async (req, res) => {
            const id = req.params.id;

            if (Array.isArray(id)) {
                throw new Error('Invalid user id');
            }

            const user = await this.service.getUserById(id);
            res.json(ApiResponse.success(user, `User with id ${id} gotten`));
        }
    );

    list = asyncHandler(
        async (req, res) => {
            const users = await this.service.listUsers();
            res.json(ApiResponse.success(users, 'Users list'));
        }
    );

    updateUser = asyncHandler(
        async (req, res) => {
            const user = await this.service.updateUser(req.params.id as string, req.body);
            res.json(ApiResponse.success(user, `User with id ${req.params.id} successfully updated`));
        }
    );

    loginUser = asyncHandler(
        async (req, res) => {
            const token = await this.service.loginUser(req.body);
            console.log(`Token --> ${token}`)
            res.json(ApiResponse.success(token, `Login successful`));
        }
    );



    aboutMe = asyncHandler(
        async (req, res) => {
            const user = await this.service.aboutMe(req);
            res.json(ApiResponse.success(user, 'About user'));
        }
    );

}