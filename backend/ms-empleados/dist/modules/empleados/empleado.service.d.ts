import { Repository } from 'typeorm';
import { EmpleadoEntity } from './entities/empleado.entity';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { LoginEmpleadoDto } from './dto/login-empleado.dto';
export declare class EmpleadoService {
    private readonly empleadoRepo;
    constructor(empleadoRepo: Repository<EmpleadoEntity>);
    findAll(): Promise<EmpleadoEntity[]>;
    findOne(id: number): Promise<EmpleadoEntity>;
    create(dto: CreateEmpleadoDto): Promise<{
        mensaje: string;
        empleado: EmpleadoEntity;
    }>;
    update(id: number, dto: UpdateEmpleadoDto): Promise<{
        mensaje: string;
        empleado: EmpleadoEntity;
    }>;
    login(dto: LoginEmpleadoDto): Promise<{
        mensaje: string;
        empleado: EmpleadoEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
