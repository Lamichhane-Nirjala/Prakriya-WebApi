import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name) private readonly studentModel: Model<UserDocument>
  ) { }

  async create(createUserDto: CreateUserDto) {
    const username = createUserDto.username.trim().toLowerCase();
    const email = createUserDto.email.trim().toLowerCase();
    const [existingUsername, existingEmail] = await Promise.all([
      this.studentModel.exists({ username }).exec(),
      this.studentModel.exists({ email }).exec(),
    ]);

    if (existingUsername) {
      throw new ConflictException('Username is already taken');
    }
    if (existingEmail) {
      throw new ConflictException('An account with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const student = new this.studentModel({
      ...createUserDto,
      username,
      fullname: createUserDto.fullname.trim(),
      email,
      password: hashedPassword,
    });

    try {
      await student.save();
    } catch (error) {
      const duplicateField = getDuplicateKeyField(error);
      if (duplicateField === 'username') {
        throw new ConflictException('Username is already taken');
      }
      if (duplicateField === 'email') {
        throw new ConflictException('An account with this email already exists');
      }
      throw error;
    }

    return student;
  }

  async findAll() {
    const users = await this.studentModel.find().select('-password');
    return users;
  }

  findByEmail(email: string) {
    return this.studentModel.findOne({ email: email.trim().toLowerCase() }).exec();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}

function getDuplicateKeyField(error: unknown): string | undefined {
  if (
    typeof error !== 'object' ||
    error === null ||
    !('code' in error) ||
    error.code !== 11000
  ) {
    return undefined;
  }

  const keyDetails =
    'keyPattern' in error
      ? error.keyPattern
      : 'keyValue' in error
        ? error.keyValue
        : undefined;

  if (typeof keyDetails !== 'object' || keyDetails === null) {
    return undefined;
  }

  return Object.keys(keyDetails)[0];
}