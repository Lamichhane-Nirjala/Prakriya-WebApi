import { Transform } from 'class-transformer';
import {
    IsEmail,
    IsNotEmpty,
    IsString,
    MinLength,
    MaxLength,
    IsOptional,
    Matches,
} from 'class-validator';

export class CreateUserDto {
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim().toLowerCase() : value,
    )
    @IsString()
    @IsNotEmpty()
    @MinLength(3, { message: 'Username must be at least 3 characters' })
    @MaxLength(20, { message: 'Username must be 20 characters or fewer' })
    @Matches(/^[a-z0-9_]+$/, {
        message: 'Username may contain only letters, numbers, and underscores',
    })
    username: string;

    @IsNotEmpty()
    @IsString({ message: "Name string ma hala" })
    fullname: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password: string;

    @IsOptional()
    @IsString()
    role?: string;
}
