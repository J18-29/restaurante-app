import { MesaEntity } from '../../mesas/entities/mesa.entity';
import { ComandaItemEntity } from './comanda-item.entity';
export type EstadoComanda = 'pendiente' | 'en_preparacion' | 'listo' | 'servido' | 'pagado';
export declare class ComandaEntity {
    id: number;
    tableId: number;
    mesa: MesaEntity;
    estado: EstadoComanda;
    createdAt: Date;
    items: ComandaItemEntity[];
}
