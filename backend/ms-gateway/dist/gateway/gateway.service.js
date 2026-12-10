"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayService = void 0;
const common_1 = require("@nestjs/common");
let GatewayService = class GatewayService {
    constructor() {
        this.targets = {
            clientes: process.env.CLIENTES_SERVICE_URL || 'http://ms-clientes:3002',
            empleados: process.env.EMPLEADOS_SERVICE_URL || 'http://ms-empleados:3001',
        };
    }
    async forward(target, subPath, req) {
        const baseUrl = this.targets[target].replace(/\/+$/, '');
        const cleanSubPath = subPath ? `/${subPath.replace(/^\/+/, '')}` : '';
        const queryString = req.originalUrl.includes('?')
            ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
            : '';
        const url = `${baseUrl}/${target}${cleanSubPath}${queryString}`;
        const headers = {
            'Content-Type': 'application/json',
        };
        if (req.headers.authorization) {
            headers['Authorization'] = String(req.headers.authorization);
        }
        const method = req.method.toUpperCase();
        const hasBody = !['GET', 'HEAD'].includes(method) && req.body !== undefined;
        let response;
        try {
            response = await fetch(url, {
                method,
                headers,
                body: hasBody ? JSON.stringify(req.body) : undefined,
            });
        }
        catch (error) {
            throw new common_1.HttpException({
                message: `No se pudo conectar con el servicio de ${target}`,
                targetUrl: url,
                detail: error instanceof Error ? error.message : 'Error de red',
            }, 502);
        }
        const rawText = await response.text();
        let parsedBody = null;
        if (rawText) {
            try {
                parsedBody = JSON.parse(rawText);
            }
            catch {
                parsedBody = rawText;
            }
        }
        if (!response.ok) {
            throw new common_1.HttpException(parsedBody ?? { message: `Error en ${target}`, statusCode: response.status }, response.status);
        }
        return parsedBody;
    }
};
exports.GatewayService = GatewayService;
exports.GatewayService = GatewayService = __decorate([
    (0, common_1.Injectable)()
], GatewayService);
//# sourceMappingURL=gateway.service.js.map