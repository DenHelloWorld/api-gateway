import { Observable } from 'rxjs';
import {
  RegisterUserRequest,
  ServiceResponse,
} from '../generated/proto/users/user';

export interface UserServiceGrpcClient {
  registerCustomer(request: RegisterUserRequest): Observable<ServiceResponse>;
}
