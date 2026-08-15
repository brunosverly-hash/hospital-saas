import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ConsultaService } from '../../../core/services/consulta.service';
import { PacienteService } from '../../../core/services/paciente.service';
import { MedicoService } from '../../../core/services/medico.service';

@Component({
  selector: 'app-consulta-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './consulta-form.component.html',
})
export class ConsultaFormComponent {
  private fb = inject(FormBuilder);
  private consultaService = inject(ConsultaService);
  pacienteService = inject(PacienteService);
  medicoService = inject(MedicoService);
  ref = inject(MatDialogRef<ConsultaFormComponent>);

  erro: string | null = null;

  form = this.fb.nonNullable.group({
    pacienteId: ['', Validators.required],
    medicoId: ['', Validators.required],
    data: ['', Validators.required],
    horario: ['', Validators.required],
    motivo: ['', Validators.required],
    observacoes: [''],
  });

  salvar(): void {
    this.erro = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const resultado = this.consultaService.agendar(this.form.getRawValue());
    if (resultado.ok) {
      this.ref.close(true);
    } else {
      this.erro = resultado.erro ?? 'Não foi possível agendar a consulta.';
    }
  }
}
