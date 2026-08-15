import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { LeitosBoardComponent } from '../leitos-board/leitos-board.component';
import { InternacaoService } from '../../../core/services/internacao.service';
import { LeitoService } from '../../../core/services/leito.service';
import { PacienteService } from '../../../core/services/paciente.service';
import { MedicoService } from '../../../core/services/medico.service';
import { Internacao } from '../../../core/models/internacao.model';

@Component({
  selector: 'app-internacoes-list',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule, MatIconModule, MatTabsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatDialogModule,
    PageHeaderComponent, EmptyStateComponent, LeitosBoardComponent,
  ],
  templateUrl: './internacoes-list.component.html',
  styleUrl: './internacoes-list.component.scss',
})
export class InternacoesListComponent {
  internacaoService = inject(InternacaoService);
  leitoService = inject(LeitoService);
  pacienteService = inject(PacienteService);
  medicoService = inject(MedicoService);
  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  colunas = ['paciente', 'leito', 'medico', 'entrada', 'diagnostico', 'acoes'];
  mostrarForm = false;
  erro: string | null = null;

  form = this.fb.nonNullable.group({
    pacienteId: ['', Validators.required],
    leitoId: ['', Validators.required],
    medicoResponsavelId: ['', Validators.required],
    diagnostico: ['', Validators.required],
    observacoes: [''],
  });

  nomePaciente(id: string): string {
    return this.pacienteService.getById(id)?.nome ?? '—';
  }
  nomeMedico(id: string): string {
    return this.medicoService.getById(id)?.nome ?? '—';
  }
  codigoLeito(id: string): string {
    return this.leitoService.getById(id)?.codigo ?? '—';
  }

  abrirForm(): void {
    this.mostrarForm = true;
    this.erro = null;
    this.form.reset({ pacienteId: '', leitoId: '', medicoResponsavelId: '', diagnostico: '', observacoes: '' });
  }

  internar(): void {
    this.erro = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const resultado = this.internacaoService.internar(this.form.getRawValue());
    if (resultado.ok) {
      this.mostrarForm = false;
      this.snackBar.open('Internação registrada com sucesso.', 'OK', { duration: 3000 });
    } else {
      this.erro = resultado.erro ?? 'Não foi possível registrar a internação.';
    }
  }

  darAlta(internacao: Internacao): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: { titulo: 'Dar alta', mensagem: `Confirmar alta para ${this.nomePaciente(internacao.pacienteId)}? O leito será liberado.`, corConfirmar: 'primary', textoConfirmar: 'Confirmar alta' },
      })
      .afterClosed()
      .subscribe((confirmado) => {
        if (confirmado) {
          this.internacaoService.darAlta(internacao.id);
          this.snackBar.open('Alta registrada. Leito liberado.', 'OK', { duration: 3000 });
        }
      });
  }
}
