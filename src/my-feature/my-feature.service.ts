
import { Injectable } from '@nestjs/common';
import { User } from './entity/user.entity.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class MyFeatureService {

  // GET all users
  getUserData() {
    return User;
  }

  // CREATE user
  createUserData(userData: CreateUserDTO) {
    const newUser = {
      id: User.length + 1,
      name: userData.name ?? 'Default Name',
      email: userData.email ?? 'Default email',
    };

    User.push(newUser);
    return newUser;
  }

  // UPDATE user
  updateUserData(id: number, userData: UpdateUserDto) {
    const user = User.find((user) => user.id === id);

    if (!user) {
      return 'User Not Found';
    }

    user.name = userData.name ?? user.name;
    user.email = userData.email ?? user.email;

    return user;
  }

}
