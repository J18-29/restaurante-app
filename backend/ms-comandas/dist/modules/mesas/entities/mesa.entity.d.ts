import { ComandaEntity } from '../../comandas/entities/comanda.entity';
export type EstadoMesa = 'libre' | 'ocupada';
export declare class MesaEntity {
    id: number;
    numero: string;
    estado: EstadoMesa;
    comandas: ComandaEntity[];
}
