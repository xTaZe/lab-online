import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth'; // À adapter pour le Docker
  private router = inject(Router);
  private http = inject(HttpClient);
  private cookieService = inject(CookieService);

  constructor() { }

  login(credentials: any): Observable<any> {
    // Simuler un appel API pour la compilation
    // return this.http.post(`${this.apiUrl}/login`, credentials);
    
    // Pour la compilation, on simule une réponse réussie
    this.cookieService.set('JSESSIONID', 'fake-session-id', 1, '/');
    this.cookieService.set('isAdmin', credentials.username === 'admin' ? 'true' : 'false', 1, '/');
    return of({ success: true });
  }

  register(user: any): Observable<any> {
    // Simuler un appel API pour la compilation
    // return this.http.post(`${this.apiUrl}/register`, user);
    return of({ success: true });
  }

  logout(): void {
    this.cookieService.delete('JSESSIONID', '/');
    this.cookieService.delete('isAdmin', '/');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.cookieService.check('JSESSIONID');
  }

  getIsAdmin(): boolean {
    return this.cookieService.get('isAdmin') === 'true';
  }
}
