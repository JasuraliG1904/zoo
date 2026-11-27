import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  
  //localhost:3003

  @Get()  //(url)
  public getHello(): string {
    return this.appService.getHello();
  }
  //localhost:3003/detail
  @Get('detail')
  public getDetail(): string {
    return this.appService.getDetail();
  }
}
