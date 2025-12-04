import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {BankAccount, Customer} from '../customers/customers';
import {AccountService} from '../../services/account-service';
import {CustomerService} from '../../services/customer.service';
declare const bootstrap: any;

@Component({
  selector: 'app-account',
    imports: [
        FormsModule
    ],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit{
  account : BankAccount = {} as BankAccount;
  accounts : BankAccount[] = [];
  customers : Customer[] = [];
  customerId : number = 0;
  selectedAccount: BankAccount = {
    id: null as number | null,
    balance: 0,
    status: 'CREATED',
  } as BankAccount;

  constructor(private accountService: AccountService, private customerService: CustomerService) {}

  ngOnInit() {
    this.getAllAccounts();
    this.getAllCustomers();
  }

  getAllAccounts() {
    this.accountService.getAllAccounts().subscribe({
      next: response => {
        this.accounts = response as BankAccount[];
      },
      error: err => {
        console.log(err)
      }
    });
    // this.customers = this.accountService.customers
  }

  getAllCustomers() {
    this.customerService.getAllCustomers().subscribe({
      next: response => {
        this.customers = response as Customer[];
      },
      error: err => {
        console.log(err)
      }
    });
  }

  getAccount(id: number) {
    this.accountService.getAccount(id).subscribe({
      next: response => {
        this.account = response as BankAccount;
      },
      error: err => {
        console.log(err)
      },
      complete: () => {

      }
    });
  }

  deleteAccount(account : BankAccount) {
    const isConfirmed = confirm('Etes-vous sûr de vouloir supprimer ce client ?');
    if (!isConfirmed) return;
    this.accountService.deleteAccount(account.id).subscribe({
      next: response => {
        this.getAllAccounts()
      },
      error: err => {
        console.log(err)
      },
      complete: () => {

      }
    });
  }

  newAccount() {
    this.selectedAccount = {
      status: 'CREATED',
    } as BankAccount;
  }

  editAccount(account: BankAccount) {
    console.log(account)
    this.selectedAccount = { ...account } as BankAccount;
    console.log(this.selectedAccount)
  }

  saveAccount() {
    if (!this.selectedAccount) return;

    let operation;

    if (this.selectedAccount.id && this.selectedAccount.id > 0) {
      operation = this.accountService.updateAccount(this.selectedAccount);
    } else {
      operation = this.accountService.createAccount(this.selectedAccount);
    }

    operation.subscribe(() => {
      this.getAllAccounts();
      this.closeModal();
    });

  }

  closeModal() {
    const modalEl = document.getElementById('clientModal');
    if (modalEl) {
      const modal = bootstrap.Modal.getInstance(modalEl)
        || new bootstrap.Modal(modalEl);
      modal.hide();
    }
  }
}
