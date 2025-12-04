import { Routes } from '@angular/router';
import {Customers} from './components/customers/customers';
import {Login} from './components/login/login';
import {Home} from './components/home/home';
import {Account} from './components/account/account';
import {Operations} from './components/operations/operations';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: Home,
    children: [
      {
        path: 'accounts',
        component: Account
      },
      {
        path: 'customers',
        component: Customers
      },
      {
        path: 'operations',
        component: Operations
      }
    ]
  }
];
