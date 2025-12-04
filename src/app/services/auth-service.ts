import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private router: Router, private http: HttpClient ) {}

  login(username: string, password: string): void {
    const body = new URLSearchParams();
    const headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');

    body.set('username', username);
    body.set('password', password);
    this.http.post<any>(`api/auth/login`, body.toString(), {headers})
      .subscribe({
        next: (response)  => {
          localStorage.setItem('user', JSON.stringify(response));
          console.log(response)
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
        }
      }
    );
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('user');
  }

  getUser(): any {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }
}
