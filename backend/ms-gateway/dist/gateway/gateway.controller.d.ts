import { Request } from 'express';
import { GatewayService } from './gateway.service';
export declare class GatewayController {
    private readonly gatewayService;
    constructor(gatewayService: GatewayService);
    proxyClientesRoot(req: Request): Promise<unknown>;
    proxyClientesSubPath(subPath: string, req: Request): Promise<unknown>;
    proxyEmpleadosRoot(req: Request): Promise<unknown>;
    proxyEmpleadosSubPath(subPath: string, req: Request): Promise<unknown>;
}
