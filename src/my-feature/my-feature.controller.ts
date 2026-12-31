import { Body, Controller, Get, Param, Post, Put } from "@nestjs/common";
import { MyFeatureService } from "./my-feature.service.js";
import { CreateUserDTO } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Controller('first-feature') // prefix localhost:8080/first-feature
export class MyFeatureController{ 
    constructor(private readonly firstFeatureService: MyFeatureService){}

    @Get("/show") // localhost:8080/first-feature/show
    getFirstFeature(){
        return "My First Feature"
    }
    @Get("/") // localhost:8080/first-feature/
    getUser(){
        return this.firstFeatureService.getUserData();
    }
    @Post("/")
    createUser( 
        @Body() userInput: CreateUserDTO
    ){
        return this.firstFeatureService.createUserData(userInput);
        
    }
    @Put("/:id")
    updateUser(
      @Param('id') id: string,
      @Body() userData: UpdateUserDto
  ) {
    return this.firstFeatureService.updateUserData(
      id === '123' ? 123 : parseInt(id),
      userData
    );
  }

//   // DELETE user by ID
//   @Delete("/:id")
//   deleteUser(@Param('id') id: string) {
//     if (id === '123') {
//       return "Deleted";
//     } else {
//       return "Not Deleted";
//     }
//   }
    
}

//create 3 more endpoints for update, delete and get by id
//@Get("/:id") // localhost:<Port>/first-feature/:id
//@Put("/:id") // localhost:<Port>/first-feature/:id
//Make DTO for update user, and use it in the update endpoint
//@Delete("/:id") // localhost:<Port>/first-feature/:id
//if id is 123 return "Deleted", else return "Not Deleted"