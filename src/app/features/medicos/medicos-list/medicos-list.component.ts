import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { MedicoService } from '../../../core/services/medico.service';
import { DepartamentoService } from '../../../core/services/departamento.service';
import { MedicoFormComponent } from '../medico-form/medico-form.component';
import { Medico } from '../../../core/models/medico.model';

@Component({
  selector: 'app-medicos-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatTooltipModule, MatChipsModule,
    PageHeaderComponent, EmptyStateComponent, LoadingSpinnerComponent,
  ],
  templateUrl: './medicos-list.component.html',
  styleUrl: './medicos-list.component.scss',
})
export class MedicosListComponent {
  medicoService = inject(MedicoService);
  departamentoService = inject(DepartamentoService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  colunas = ['nome', 'crm', 'especialidade', 'departamento', 'status', 'acoes'];

  nomeDepartamento(id: string): string {
    return this.departamentoService.getById(id)?.nome ?? '—';
  }

  novo(): void {
    this.dialog.open(MedicoFormComponent, { width: '600px', data: null }).afterClosed().subscribe((salvou) => {
      if (salvou) this.snackBar.open('Médico cadastrado com sucesso.', 'OK', { duration: 3000 });
    });
  }

  editar(medico: Medico): void {
    this.dialog.open(MedicoFormComponent, { width: '600px', data: medico }).afterClosed().subscribe((salvou) => {
      if (salvou) this.snackBar.open('Médico atualizado com sucesso.', 'OK', { duration: 3000 });
    });
  }

  excluir(medico: Medico): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: { titulo: 'Excluir médico', mensagem: `Deseja realmente excluir "${medico.nome}"?` },
      })
      .afterClosed()
      .subscribe((confirmado) => {
        if (confirmado) {
          this.medicoService.remove(medico.id);
          this.snackBar.open('Médico removido.', 'OK', { duration: 3000 });
        }
      });
  }
}
