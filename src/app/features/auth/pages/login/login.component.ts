import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  readonly form = this.fb.nonNullable.group({
    email:    ['admin@saludanimal.pe', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(6)]]
  });

  error = '';
  mostrarPass = false;

  constructor(private readonly fb: FormBuilder, private readonly router: Router) {}

  ingresar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { email, password } = this.form.getRawValue();
    if (email === 'admin@saludanimal.pe' && password === '123456') {
      this.router.navigate(['/mascotas']);
    } else {
      this.error = 'Credenciales incorrectas. Intenta de nuevo.';
    }
  }
}
