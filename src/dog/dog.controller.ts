import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service.js';
import type { Request } from 'express';

//localhost:3003/dog

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  //localhost:3003/dog/greet

  @Get('greet/:id')
  //   public introduce(@Req() request: Request): string {
  //     console.log("params:", request.params);
  //     console.log("query:", request.query);
  //     return this.dogService.introduce();
  public introduce(@Param() params: any, @Query() query: any): string {
    console.log('params:', params);
    console.log('query:', query);
    return this.dogService.introduce();
  }

  @Post('edit')
  public modifyDetail(@Body() body:any): string {
    console.log("body:", body);
    
    return this.dogService.modifyDetail();
  }
}
