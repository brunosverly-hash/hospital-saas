import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Paciente } from '../../../core/models/paciente.model';
import { PacienteService } from '../../../core/services/paciente.service';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './paciente-form.component.html',
})
export class PacienteFormComponent {
  private fb = inject(FormBuilder);
  private pacienteService = inject(PacienteService);
  ref = inject(MatDialogRef<PacienteFormComponent>);
  data = inject<Paciente | null>(MAT_DIALOG_DATA);

  tiposSanguineos = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  form = this.fb.nonNullable.group({
    nome: [this.data?.nome ?? '', [Validators.required, Validators.minLength(3)]],
    cpf: [this.data?.cpf ?? '', [Validators.required]],
    dataNascimento: [this.data?.dataNascimento ?? '', [Validators.required]],
    telefone: [this.data?.telefone ?? '', [Validators.required]],
    email: [this.data?.email ?? ''],
    tipoSanguineo: [this.data?.tipoSanguineo ?? ''],
    convenio: [this.data?.convenio ?? ''],
    alergias: [this.data?.alergias ?? ''],
  });


  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valores = this.form.getRawValue();
    if (this.data) {
      this.pacienteService.update(this.data.id, valores);
    } else {
      this.pacienteService.criarPaciente(valores);
    }
    this.ref.close(true);
  }
}
