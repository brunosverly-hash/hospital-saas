import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Medico } from '../../../core/models/medico.model';
import { MedicoService } from '../../../core/services/medico.service';
import { DepartamentoService } from '../../../core/services/departamento.service';

@Component({
  selector: 'app-medico-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './medico-form.component.html',
})
export class MedicoFormComponent {
  private fb = inject(FormBuilder);
  private medicoService = inject(MedicoService);
  departamentoService = inject(DepartamentoService);
  ref = inject(MatDialogRef<MedicoFormComponent>);
  data = inject<Medico | null>(MAT_DIALOG_DATA);

  form = this.fb.nonNullable.group({
    nome: [this.data?.nome ?? '', [Validators.required, Validators.minLength(3)]],
    crm: [this.data?.crm ?? '', [Validators.required]],
    especialidade: [this.data?.especialidade ?? '', [Validators.required]],
    telefone: [this.data?.telefone ?? '', [Validators.required]],
    email: [this.data?.email ?? ''],
    departamentoId: [this.data?.departamentoId ?? '', [Validators.required]],
    ativo: [this.data?.ativo ?? true],
  });


  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valores = this.form.getRawValue();
    if (this.data) {
      this.medicoService.update(this.data.id, valores);
    } else {
      this.medicoService.criarMedico(valores);
    }
    this.ref.close(true);
  }
}
