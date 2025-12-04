import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OperationService {
  constructor(private http: HttpClient) {
  }

  getAccountHistory(accountId: number){
    return this.http.get(`/api/accounts/${accountId}/operations`);
  }

  getAccountHistoryPageable(accountId: number, page: number, size: number){
    return this.http.get(`/api/accounts/${accountId}/pageOperations?page=${page}&size=${size}`);
  }

  debit(accountId: number, amount: number, description: string) {
    return this.http.post(`/api/operations/debit`, {accountId, amount, description});
  }

  credit(accountId: number, amount: number, description: string) {
    return this.http.post(`/api/operations/credit`, {accountId, amount, description});
  }

  transfer(accountIdSource: number, accountIdDestination: number, amount: number) {
    return this.http.post(`/api/operations/transfert`, {accountIdSource, accountIdDestination, amount});
  }
}
