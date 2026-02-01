import { Router } from "express";
import { UserController } from "./UserController";
import { validationMiddleware } from "../../../api/middlewares/validation.middleware";
import { CreateUserDto } from "../application/dtos/CreateUser.dto";
import { UpdateUserDto } from "../application/dtos/UpdateUserDto";
import { LoginUserDto } from "../application/dtos/LoginUserDto";
import { authMiddleware } from "../../../api/middlewares/auth.middleware";
import { authorize } from "../../../api/middlewares/authorize.middleware";
import { Role } from "../../../core/security/roles";
import { Permission } from "../../../core/security/permissions";

const router = Router();
const controller = new UserController();


router.post(
    '/',
    authMiddleware,
    authorize({
        roles: [Role.ADMIN],
        permissions: [Permission.USER_CREATE]
    }),
    validationMiddleware(CreateUserDto),
    controller.create
);


router.get(
    '/',
    controller.list
);


router.post('/login', validationMiddleware(LoginUserDto), controller.loginUser);


router.get(
    '/me',
    authMiddleware,
    controller.aboutMe
);



router.get('/:id', authMiddleware, controller.getById);

router.put(
    '/:id',
    authMiddleware,
    authorize({
        roles: [Role.ADMIN, Role.HR],
        permissions: [Permission.USER_UPDATE, Permission.USER_UPDATE, Permission.EMPLOYEE_UPDATE]
    }),
    validationMiddleware(UpdateUserDto), 
    controller.updateUser
);




export default router;