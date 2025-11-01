import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar">
      <div class="logo">
        <a [routerLink]="['/']">OnlineLab Blog</a>
      </div>
      <div class="nav-links">
        <a [routerLink]="['/']">Accueil</a>
        <ng-container *ngIf="!authService.isLoggedIn()">
          <a [routerLink]="['/login']">Connexion</a>
          <a [routerLink]="['/register']">Inscription</a>
        </ng-container>
        <ng-container *ngIf="authService.isLoggedIn()">
          <a *ngIf="authService.getIsAdmin()" [routerLink]="['/admin']">Admin</a>
          <a (click)="logout()">Déconnexion</a>
        </ng-container>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
}
