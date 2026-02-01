import { DeepPartial, FindManyOptions, FindOneOptions, ObjectLiteral, Repository } from "typeorm";

export abstract class BaseRepository<T extends ObjectLiteral>{

    protected readonly repository: Repository<T>;

    constructor(repository: Repository<T>){
        this.repository = repository;
    }

    create(data: DeepPartial<T>): T {
        return this.repository.create(data);
    }


    save(entity: T): Promise<T>{
        return this.repository.save(entity);
    }


    findById(id: string, options?: FindOneOptions<T>): Promise<T | null> {
        return this,this.repository.findOne({
            where: {id} as any,
            ...options
        })
    }


    findAll(options?: FindManyOptions<T>): Promise<T[]>{
        return this.repository.find(options);
    }

    delete(id: string): Promise<void>{
        return this.repository.delete(id).then(() => undefined);
    }

}