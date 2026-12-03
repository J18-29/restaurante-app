"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./tracing");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
    }));
    const env = globalThis.process?.env;
    const port = Number(env?.PORT || env?.PORT_CONTRACTS || 3007);
    await app.listen(port);
    console.log(`ms-contracts escuchando en el puerto ${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map