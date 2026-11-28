import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-forgetpassword',
  styleUrl: './forgetpassword.component.css',
  templateUrl: './forgetpassword.component.html',
})
export class ForgetpasswordComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  showPassword: boolean = false;
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
  showRePassword: boolean = false;
  toggleRePasswordVisibility(): void {
    this.showRePassword = !this.showRePassword;
  }
  msgError = signal('');
  step = signal(1);
  email = new FormControl('', [Validators.required, Validators.email]);
  code = new FormControl('', [Validators.required, Validators.minLength(6)]);
  newPassword = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
  ]);
  submitEmail(e: Event): void {
    this.msgError.set('');
    e.preventDefault();
    if (this.email.valid) {
      const data = {
        email: this.email.value,
      };
      this.authService.forgotPassword(data).subscribe({
        next: (res) => {
          console.log(res);
          if (res.statusMsg === 'success') {
            this.step.set(2);
          }
        },
        error: (err) => {
          console.log(err);
          this.msgError.set(err.error.message);
        },
      });
    }
  }
  sumbitCode(e: Event): void {
    this.msgError.set('');
    e.preventDefault();
    if (this.code.valid) {
      const data = {
        resetCode: this.code.value,
      };
      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'Success') {
            this.step.set(3);
          }
        },
        error: (err) => {
          console.log(err);
          this.msgError.set(err.error.message);
        },
      });
    }
  }
  submitPassword(e: Event): void {
    this.msgError.set('');
    e.preventDefault();
    if (this.newPassword.valid) {
      const data = {
        email: this.email.value,
        newPassword: this.newPassword.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          console.log(res);
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('token', res.token);
          }
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.log(err);
          this.msgError.set(err.error.message);
        },
      });
    }
  }
}
