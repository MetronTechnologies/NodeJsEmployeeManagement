import { Repository } from "typeorm/repository/Repository";
import { BaseRepository } from "../../../core/infrastructure/BaseRepository";
import { User } from "../domain/User.entity";

export class UserRepository extends BaseRepository<User>{

    constructor(repository: Repository<User>){
        super(repository);
    }

    async findByEmail(email: string): Promise<User | null>{
        return this.repository.findOne(
            {where: {email}}
        );
    }
    
}