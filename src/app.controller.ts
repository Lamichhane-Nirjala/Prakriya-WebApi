import { Controller, Get, Param,Post, Put, Patch, Delete, Body } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
  @Get('/greet')
  getGreet(){
    return 'HELLO Greet';
  }
  @Get('/greet/:name')
  getGreetWithName(@Param('name') myName: string): string {
    return "Hello" + myName;;
  }

  @Post('/create')
  createData(
    @Body() myData: any
  ){
    const { name, age} = myData;
    return "Created:" + name
  }

  @Put('/update/:uuid')
  updateData(
    @Param('uuid') myUuid: string,
    @Body() nayaData:{ name: string, age: number}
  ){
    const { name, age} = nayaData;
    return {fulName: name, age: age, iid: myUuid};
  }
  
  @Delete('/delete/:uuid')
  deleteData(
    @Param('uuid') myUuid : string,

  ){
    if (myUuid=== '123'){
      return "Deleted"
    }
    else{
      return"Not Deleted"
    }
  }
}
