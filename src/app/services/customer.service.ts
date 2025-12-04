import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Customer} from '../components/customers/customers';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  customer = [];

  constructor(private http: HttpClient) {
  }

  getAllCustomers() {
    return this.http.get("/api/customers");
  }

  // getAllCustomers() {
  //   return this.http.get("/api/customers").subscribe({
  //     next: response => {
  //       this.customers = response as Customer[];
  //     },
  //     error: err => {
  //       console.log(err)
  //     }
  //   });
  // }

  createCustomer(customer: Customer) {
    return this.http.post(`/api/customers`, customer);
  }

  getCustomer(id: number) {
    return this.http.get(`/api/customers/${id}`);
  }


  updateCustomer(customer: Customer) {
    return this.http.put(`/api/customers/${customer.id}`, customer);
  }

  deleteCustomer(id: number) {
    return this.http.get(`/api/customers/${id}`);
  }
}
