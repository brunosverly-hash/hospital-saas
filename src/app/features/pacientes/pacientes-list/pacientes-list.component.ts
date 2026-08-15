import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { PacienteService } from '../../../core/services/paciente.service';
import { PacienteFormComponent } from '../paciente-form/paciente-form.component';
import { Paciente } from '../../../core/models/paciente.model';

@Component({
  selector: 'app-pacientes-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule,
    MatDialogModule, MatTooltipModule, PageHeaderComponent, EmptyStateComponent, LoadingSpinnerComponent,
  ],
  templateUrl: './pacientes-list.component.html',
  styleUrl: './pacientes-list.component.scss',
})
export class PacientesListComponent {
  pacienteService = inject(PacienteService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  colunas = ['nome', 'cpf', 'telefone', 'convenio', 'acoes'];
  termoBusca = signal('');

  pacientesFiltrados = computed(() => this.pacienteService.buscarPorTexto(this.termoBusca()));

  buscar(valor: string): void {
    this.termoBusca.set(valor);
  }

  novo(): void {
    this.dialog.open(PacienteFormComponent, { width: '600px', data: null }).afterClosed().subscribe((salvou) => {
      if (salvou) this.snackBar.open('Paciente cadastrado com sucesso.', 'OK', { duration: 3000 });
    });
  }

  editar(paciente: Paciente): void {
    this.dialog.open(PacienteFormComponent, { width: '600px', data: paciente }).afterClosed().subscribe((salvou) => {
      if (salvou) this.snackBar.open('Paciente atualizado com sucesso.', 'OK', { duration: 3000 });
    });
  }

  excluir(paciente: Paciente): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: { titulo: 'Excluir paciente', mensagem: `Deseja realmente excluir "${paciente.nome}"? Essa ação não pode ser desfeita.` },
      })
      .afterClosed()
      .subscribe((confirmado) => {
        if (confirmado) {
          this.pacienteService.remove(paciente.id);
          this.snackBar.open('Paciente removido.', 'OK', { duration: 3000 });
        }
      });
  }
}
