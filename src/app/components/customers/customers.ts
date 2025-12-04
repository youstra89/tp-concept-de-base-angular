import {Component, OnInit} from '@angular/core';
import {CustomerService} from '../../services/customer.service';
import {FormsModule} from '@angular/forms';
declare const bootstrap: any;

export interface Customer {
  id: number
  name: string
  email: string
  bankAccounts: BankAccount[]
}

export interface BankAccount {
  id: number
  balance: number
  status: 'CREATED' | 'ACTIVATED' | 'SUSPENDED'
  customer: Customer
  type: 'CA' | 'SA';
  createdAt: string;
  accountOperations: AccountOperation[]

}

export interface AccountOperation {
  id: number
  operationDate: string
  amount: number
  type: 'DEBIT' | 'CREDIT'
  bankAccount: BankAccount
  description: string
}

export interface AccountOperationHistory {
  accountId: number
  balance: number;
  customerName: string;
  currentPage: number;
  totalPages: number;
  totalElement: number;
  pageSize: number;
  accountOperationDTOS: AccountOperation[];
}


@Component({
  selector: 'app-customers',
  imports: [
    FormsModule
  ],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit {
  customer : Customer = {} as Customer;
  customers : Customer[] = [];
  selectedCustomer: Customer = {
    id: null as number | null,
    name: '',
    email: '',
  } as Customer;

  constructor(private customerService: CustomerService ) {}

  ngOnInit() {
    this.getAllCustomers();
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
    // this.customers = this.customerService.customers
  }

  getCustomer(id: number) {
    this.customerService.getCustomer(id).subscribe({
      next: response => {
        this.customer = response as Customer;
      },
      error: err => {
        console.log(err)
      },
      complete: () => {

      }
    });
  }

  deleteCustomer(customer : Customer) {
    const isConfirmed = confirm('Etes-vous sûr de vouloir supprimer ce client ?');
    if (!isConfirmed) return;
    this.customerService.deleteCustomer(customer.id).subscribe({
      next: response => {
        this.getAllCustomers()
      },
      error: err => {
        console.log(err)
      },
      complete: () => {

      }
    });
  }

  newClient() {
    this.selectedCustomer = {
      id: 0,
      name: '',
      email: '',
    } as Customer;
  }

  editClient(customer: Customer) {
    this.selectedCustomer = { ...customer } as Customer;
  }

  saveClient() {
    if (!this.selectedCustomer) return;

    let operation;

    if (this.selectedCustomer.id && this.selectedCustomer.id > 0) {
      operation = this.customerService.updateCustomer(this.selectedCustomer);
    } else {
      operation = this.customerService.createCustomer(this.selectedCustomer);
    }

    operation.subscribe(() => {
      this.getAllCustomers();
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
