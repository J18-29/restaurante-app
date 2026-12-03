import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return { status: 'ok', service: 'ms-compras' };
  }

  @Get('health')
  getHealth() {
    return { status: 'ok', service: 'ms-compras' };
  }

  @Get('compras')
  getComprasHealth() {
    return { status: 'ok', service: 'ms-compras' };
  }
}