import { Column, Entity } from "typeorm";
import { BaseEntity } from "../../../core/domain/BaseEntity";
import { Role } from "../../../core/security/roles";

@Entity('users')
export class User extends BaseEntity{

    @Column({unique: true})
    email!: string;

    @Column()
    password!: string;

    @Column()
    firstname!: string;

    @Column()
    lastname!: string;

    @Column({default: true})
    isActive!: boolean;

    @Column({
        type: 'varchar',
        default: Role.EMPLOYEE
    })
    role!: Role;

}