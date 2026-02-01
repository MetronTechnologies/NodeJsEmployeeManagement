import { IsEmail, IsEnum, IsNotEmpty, IsOptional, MinLength } from "class-validator";
import { Role } from "../../../../core/security/roles";

export class CreateUserDto{
    @IsEmail()
    email!: string;

    @IsNotEmpty()
    firstname!: string;

    @IsNotEmpty()
    lastname!: string;

    @IsNotEmpty()
    @MinLength(6)
    password!: string;

    @IsOptional()
    @IsEnum(Role)
    role?: Role;


}