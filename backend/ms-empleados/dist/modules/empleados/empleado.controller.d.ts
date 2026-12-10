import { EmpleadoService } from './empleado.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { LoginEmpleadoDto } from './dto/login-empleado.dto';
export declare class EmpleadoController {
    private readonly empleadoService;
    constructor(empleadoService: EmpleadoService);
    findAll(): Promise<import("./entities/empleado.entity").EmpleadoEntity[]>;
    create(dto: CreateEmpleadoDto): Promise<{
        mensaje: string;
        empleado: import("./entities/empleado.entity").EmpleadoEntity;
    }>;
    login(dto: LoginEmpleadoDto): Promise<{
        mensaje: string;
        empleado: import("./entities/empleado.entity").EmpleadoEntity;
    }>;
    update(id: number, dto: UpdateEmpleadoDto): Promise<{
        mensaje: string;
        empleado: import("./entities/empleado.entity").EmpleadoEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
