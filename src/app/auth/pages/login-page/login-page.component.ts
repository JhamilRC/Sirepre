import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  fb = inject(FormBuilder);
  hasError = signal(false);
  isPosting = signal(false);
  router = inject(Router);

  authService = inject(AuthService);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.minLength(6)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      return;
    }
    // // this.authService.fecha();
    const { email = '', password = '' } = this.loginForm.value;

    this.authService.login(email!, password!)
      .subscribe(
        (isAuthenticated) => {
          if (isAuthenticated) {
            this.router.navigateByUrl('/mon/');
            return;
          }
          this.hasError.set(true);
          setTimeout(() => {
            this.hasError.set(false);
          }, 2000);
        });
  }

  // Check Authentication

  // Registro

  // Logout
}
