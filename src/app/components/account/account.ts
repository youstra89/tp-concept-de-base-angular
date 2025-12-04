import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {BankAccount, Customer} from '../customers/customers';
import {AccountService} from '../../services/account-service';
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
  selectedAccount: BankAccount = {
    id: null as number | null,
    balance: 0,
    status: 'CREATED',
  } as BankAccount;

  constructor(private accountService: AccountService ) {}

  ngOnInit() {
    this.getAllAccounts();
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
