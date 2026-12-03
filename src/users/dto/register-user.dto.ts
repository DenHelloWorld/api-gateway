import { IsEmail, IsIn, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { RegisterUserRequest } from '@DenHelloWorld/service-protos/dist/proto/users/user';

export class RegisterUserDto implements RegisterUserRequest {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsIn(['CUSTOMER', 'ADMIN'])
  role: string;

  @IsString()
  @MinLength(6)
  password: string;
}
