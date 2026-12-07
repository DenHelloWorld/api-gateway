import { Customer } from '../generated/proto/users/customer';

export interface CustomerModel extends Omit<Customer, 'createdAt' | 'updatedAt'> {
  createdAt: string | undefined;
  updatedAt: string | undefined;
}

export interface RegisterCustomerResult {
  statusCode: number;
  message: string;
  customer: CustomerModel | undefined;
}
