import { Observable } from 'rxjs';
import {
  RegisterUserRequest,
  ServiceResponse,
} from '@DenHelloWorld/service-protos/dist/proto/users/user';

export interface UserServiceGrpcClient {
  registerCustomer(request: RegisterUserRequest): Observable<ServiceResponse>;
}
