"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const port = Number(process.env.PORT_EMPLEADOS || process.env.PORT || 3001);
    await app.listen(port);
    console.log(`Microservicio ms-empleados escuchando en http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map