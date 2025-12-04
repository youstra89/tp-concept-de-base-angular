import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BankAccount} from '../components/customers/customers';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor(private http: HttpClient) {
  }

  getAllAccounts() {
    return this.http.get("/api/accounts");
  }


  createAccount(bankAccount: BankAccount) {
    return this.http.post(`/api/accounts`, bankAccount);
  }

  getAccount(id: number) {
    return this.http.get(`/api/accounts/${id}`);
  }


  updateAccount(bankAccount: BankAccount) {
    return this.http.put(`/api/accounts/${bankAccount.id}`, bankAccount);
  }

  deleteAccount(id: number) {
    return this.http.get(`/api/accounts/${id}`);
  }
}
