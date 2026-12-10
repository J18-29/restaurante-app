import { ComandaEntity } from './comanda.entity';
export declare class ComandaItemEntity {
    id: number;
    orderId: number;
    comanda: ComandaEntity;
    productId: number;
    cantidad: number;
    observaciones?: string | null;
}
