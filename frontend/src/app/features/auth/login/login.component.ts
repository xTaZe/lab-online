import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service'; // Chemin corrigé

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <h2>Connexion</h2>
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="username">Nom d'utilisateur</label>
          <input type="text" id="username" name="username" [(ngModel)]="credentials.username" required>
        </div>
        <div class="form-group">
          <label for="password">Mot de passe</label>
          <input type="password" id="password" name="password" [(ngModel)]="credentials.password" required>
        </div>
        <button type="submit" class="btn btn-primary">Se connecter</button>
      </form>
      <p *ngIf="errorMessage" class="error-message">{{ errorMessage }}</p>
      <p>Pas encore de compte ? <a [routerLink]="['/register']">S'inscrire</a></p>
    </div>
  `,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  errorMessage: string | null = null;

  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.errorMessage = null;
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        // La connexion est gérée par Spring Security, le succès est un statut 200
        // On redirige vers le tableau de bord admin si c'est l'admin, sinon vers l'accueil.
        if (this.authService.getIsAdmin()) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.errorMessage = "Échec de la connexion. Veuillez vérifier vos identifiants.";
        console.error('Login error:', err);
      }
    });
  }
}
