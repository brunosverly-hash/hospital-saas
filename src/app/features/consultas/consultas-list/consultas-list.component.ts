import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ConsultaService } from '../../../core/services/consulta.service';
import { PacienteService } from '../../../core/services/paciente.service';
import { MedicoService } from '../../../core/services/medico.service';
import { ConsultaFormComponent } from '../consulta-form/consulta-form.component';
import { Consulta } from '../../../core/models/consulta.model';

@Component({
  selector: 'app-consultas-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatChipsModule, MatTooltipModule,
    PageHeaderComponent, EmptyStateComponent, LoadingSpinnerComponent,
  ],
  templateUrl: './consultas-list.component.html',
  styleUrl: './consultas-list.component.scss',
})
export class ConsultasListComponent {
  consultaService = inject(ConsultaService);
  pacienteService = inject(PacienteService);
  medicoService = inject(MedicoService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  colunas = ['paciente', 'medico', 'data', 'horario', 'status', 'acoes'];

  consultasOrdenadas = computed(() =>
    [...this.consultaService.items()].sort((a, b) => (a.data + a.horario).localeCompare(b.data + b.horario))
  );

  nomePaciente(id: string): string {
    return this.pacienteService.getById(id)?.nome ?? '—';
  }

  nomeMedico(id: string): string {
    return this.medicoService.getById(id)?.nome ?? '—';
  }

  statusLabel(status: string): string {
    const mapa: Record<string, string> = { agendada: 'Agendada', em_andamento: 'Em andamento', concluida: 'Concluída', cancelada: 'Cancelada' };
    return mapa[status] ?? status;
  }

  nova(): void {
    this.dialog.open(ConsultaFormComponent, { width: '640px' }).afterClosed().subscribe((salvou) => {
      if (salvou) this.snackBar.open('Consulta agendada com sucesso.', 'OK', { duration: 3000 });
    });
  }

  concluir(consulta: Consulta): void {
    this.consultaService.concluir(consulta.id, 'Atendimento realizado.');
    this.snackBar.open('Consulta concluída.', 'OK', { duration: 3000 });
  }

  cancelar(consulta: Consulta): void {
    this.dialog
      .open(ConfirmDialogComponent, { data: { titulo: 'Cancelar consulta', mensagem: 'Deseja cancelar esta consulta?' } })
      .afterClosed()
      .subscribe((confirmado) => {
        if (confirmado) {
          this.consultaService.cancelar(consulta.id);
          this.snackBar.open('Consulta cancelada.', 'OK', { duration: 3000 });
        }
      });
  }
}
