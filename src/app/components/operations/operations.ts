import {Component, OnInit} from '@angular/core';
import {AccountOperation, AccountOperationHistory, BankAccount, Customer} from '../customers/customers';
import {OperationService} from '../../services/operation-service';
import {AccountService} from '../../services/account-service';
import {FormsModule} from '@angular/forms';
import {Pagination} from '../pagination/pagination';

@Component({
  selector: 'app-operations',
  imports: [
    FormsModule,
    Pagination
  ],
  templateUrl: './operations.html',
  styleUrl: './operations.css',
})
export class Operations implements OnInit{
  accountSource : BankAccount = {} as BankAccount;
  operation : AccountOperation = {} as AccountOperation;
  operations : AccountOperation[] = [];
  destinationAccounts : BankAccount[] = [];
  accountOperationHistory : AccountOperationHistory = {} as AccountOperationHistory;
  operationType: "debit" | "credit" | "transfert" | null = null;
  accountId: number = 0;
  destinationAccountId : number | null = null;
  amount: number = 0;
  description: string = "";
  page: number = 0;
  size: number = 5;


  constructor(private operationService: OperationService, private accountService: AccountService) {}

  ngOnInit(): void {
    this.getDestinationAccounts()
  }


  getDestinationAccounts() {
    this.accountService.getAllAccounts().subscribe({
      next: response => {
        this.destinationAccounts = response as BankAccount[];
      },
      error: err => {
        console.log(err)
      }
    });
  }

  getAccount(accountId: number) {
    this.operationService.getAccountHistoryPageable(this.accountId, this.page, this.size).subscribe({
      next: response => {
        this.accountOperationHistory = response as AccountOperationHistory;
      },
      error: err => {
        console.log(err)
      }
    });
  }

  saveOperation() {
    let apiCall;
    if(this.operationType == "debit") {
      apiCall = this.operationService.debit(this.accountId, this.amount, this.description)
    }
    else if(this.operationType == "credit") {
      apiCall = this.operationService.credit(this.accountId, this.amount, this.description)
    }
    else if(this.operationType == "transfert") {
      console.log(this.destinationAccountId)
      if(!this.destinationAccountId){
        alert("Veuillez sélectionnez un  compte de destination avant de continuer")
        return;
      }
      apiCall = this.operationService.transfer(this.accountId, this.destinationAccountId!, this.amount)
    }
    else{
      alert("Opération invalide")
      return;
    }

    apiCall.subscribe({
      next: res => {
        this.getAccount(this.accountId)
      },
      error: err => {
        console.log(err)
      }
    })
  }

  getNewPage($event: number) {
    this.page = $event
    this.getAccount(this.accountId)
  }
}
