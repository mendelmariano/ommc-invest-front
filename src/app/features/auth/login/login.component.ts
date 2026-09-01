import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService, LoginRequest } from '../services/auth.service';
import { GoogleAuthService } from '../services/google-auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;
  loading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private googleAuthService: GoogleAuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // Inicializar Google Sign-In
    this.googleAuthService.initializeGoogleSignIn();

    // Renderizar botão do Google após um pequeno delay para garantir que o DOM esteja pronto
    setTimeout(() => {
      this.googleAuthService.renderGoogleButton('google-signin-btn');
    }, 100);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = null;

    const credentials: LoginRequest = this.loginForm.value;

    this.authService.login(credentials)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loading = false;
          if (this.authService.isAuthenticated()) {
            this.router.navigate(['/dashboard']);
          } else {
            this.error = 'Resposta de autenticação inválida';
          }
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Email ou senha incorretos';
          console.error('Erro no login:', error);
        }
      });
  }

  navigateToSignup(): void {
    // Por enquanto, apenas um placeholder
    console.log('Navegar para cadastro');
  }
}
