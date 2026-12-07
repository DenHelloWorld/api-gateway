import { IsEmail, IsIn, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { RegisterUserRequest } from '@DenHelloWorld/service-protos/dist/proto/users/user';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { UserRole } from '../enums/user-role.enum';

@ApiSchema({ name: 'RegisterUser' })
export class RegisterUserDto implements RegisterUserRequest {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ enum: UserRole, enumName: 'UserRole' })
  @IsIn(['CUSTOMER', 'ADMIN'])
  role: string;

  @ApiProperty({ minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;
}
