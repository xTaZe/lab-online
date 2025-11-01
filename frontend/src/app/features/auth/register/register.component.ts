import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service'; // Chemin corrigé

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <h2>Inscription</h2>
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="username">Nom d'utilisateur</label>
          <input type="text" id="username" name="username" [(ngModel)]="user.username" required>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" [(ngModel)]="user.email" required>
        </div>
        <div class="form-group">
          <label for="password">Mot de passe</label>
          <input type="password" id="password" name="password" [(ngModel)]="user.password" required>
        </div>
        <button type="submit" class="btn btn-primary">S'inscrire</button>
      </form>
      <p *ngIf="message" class="message">{{ message }}</p>
      <p>Déjà un compte ? <a [routerLink]="['/login']">Se connecter</a></p>
    </div>
  `,
  styleUrls: ['../login/login.component.css'] // Réutiliser le même style
})
export class RegisterComponent {
  user = {
    username: '',
    email: '',
    password: ''
  };
  message: string | null = null;

  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.message = null;
    this.authService.register(this.user).subscribe({
      next: (response) => {
        this.message = "Inscription réussie. Vous pouvez maintenant vous connecter.";
        // Optionnel: rediriger vers la page de connexion après un court délai
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.message = err.error.message || "Échec de l'inscription. Veuillez réessayer.";
        console.error('Registration error:', err);
      }
    });
  }
}
