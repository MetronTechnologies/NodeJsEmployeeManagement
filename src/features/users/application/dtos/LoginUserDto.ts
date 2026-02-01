import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";

export class LoginUserDto {
    @IsOptional()
    @IsEmail()
    email!: string;


    @IsOptional()
    @IsString()
    @MinLength(8)
    password!: string;
}