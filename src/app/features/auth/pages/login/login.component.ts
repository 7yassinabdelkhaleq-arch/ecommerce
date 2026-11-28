import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { jwtDecode } from 'jwt-decode';
import { UserInfo } from '../../../../core/models/user-info.interface';
declare const Swal: {
  fire(options: {
    toast: boolean;
    position: 'top-end';
    icon: 'success';
    title: string;
    showConfirmButton: boolean;
    timer: number;
    timerProgressBar: boolean;
  }): Promise<unknown>;
};

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly platformId = inject(PLATFORM_ID);
  showPassword: boolean = false;
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  loading = signal(false);
  msgError = signal('');
  loginForm = this.fb.group({
    email: ['', [Validators.email, Validators.required]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });
  userId = signal<UserInfo>({} as UserInfo);
  submitForm(e: Event): void {
    e.preventDefault();
    if (this.loginForm.valid) {
      this.loading.set(true);
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.message === 'success') {
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem('token', res.token);
              this.userId.set(jwtDecode(localStorage.getItem('token')!));
              console.log(this.userId().id);
              localStorage.setItem('user', JSON.stringify(res.user));
              localStorage.setItem('userId', this.userId().id);
              if (typeof Swal !== 'undefined') {
                void Swal.fire({
                  toast: true,
                  position: 'top-end',
                  icon: 'success',
                  title: 'Login Successful',
                  showConfirmButton: false,
                  timer: 2500,
                  timerProgressBar: true,
                });
              }
            }
            void this.router.navigate(['/']);
            this.authService.isLogged.set(true);
          }
        },
        error: (err: HttpErrorResponse) => {
          console.log(err);
          this.msgError.set(err.error.message);
          this.loading.set(false);
        },
        complete: () => {
          this.loading.set(false);
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
