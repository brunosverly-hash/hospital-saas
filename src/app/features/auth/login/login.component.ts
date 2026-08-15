import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  ocultarSenha = true;
  erro: string | null = null;
  enviando = false;

  form = this.fb.nonNullable.group({
    email: ['admin@hospital.com', [Validators.required, Validators.email]],
    senha: ['123456', [Validators.required, Validators.minLength(6)]],
  });

  contasDemo = [
    { papel: 'Administrador', email: 'admin@hospital.com' },
    { papel: 'Médico', email: 'medico@hospital.com' },
    { papel: 'Enfermeiro', email: 'enfermeiro@hospital.com' },
    { papel: 'Recepcionista', email: 'recepcao@hospital.com' },
  ];

  preencher(email: string): void {
    this.form.patchValue({ email, senha: '123456' });
  }

  entrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.erro = null;
    this.enviando = true;
    const { email, senha } = this.form.getRawValue();
    setTimeout(() => {
      const resultado = this.auth.login(email, senha);
      this.enviando = false;
      if (resultado.ok) {
        this.router.navigate(['/dashboard']);
      } else {
        this.erro = resultado.erro ?? 'Não foi possível entrar.';
      }
    }, 300);
  }
}
