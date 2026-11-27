import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WooW';
  }

  public introduce(): string {
    return 'My name is Ruby!';
  }

  public modifyDetail(): string {
    return 'Successfully modified!';
  }
}
