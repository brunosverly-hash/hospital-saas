import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PacienteService } from '../../core/services/paciente.service';
import { MedicoService } from '../../core/services/medico.service';
import { ConsultaService } from '../../core/services/consulta.service';
import { LeitoService } from '../../core/services/leito.service';
import { InternacaoService } from '../../core/services/internacao.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatChipsModule, PageHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  auth = inject(AuthService);
  pacienteService = inject(PacienteService);
  medicoService = inject(MedicoService);
  consultaService = inject(ConsultaService);
  leitoService = inject(LeitoService);
  internacaoService = inject(InternacaoService);

  carregando = computed(
    () =>
      this.pacienteService.loading() ||
      this.medicoService.loading() ||
      this.consultaService.loading() ||
      this.leitoService.loading() ||
      this.internacaoService.loading()
  );

  hoje = new Date().toISOString().substring(0, 10);

  consultasHoje = computed(() => this.consultaService.porData(this.hoje));
  internacoesAtivas = computed(() => this.internacaoService.ativas());
  leitosOcupados = computed(() => this.leitoService.items().filter((l) => l.status === 'ocupado').length);
  totalLeitos = computed(() => this.leitoService.items().length);
  taxaOcupacao = computed(() => (this.totalLeitos() === 0 ? 0 : Math.round((this.leitosOcupados() / this.totalLeitos()) * 100)));

  consultasPorStatus = computed(() => {
    const consultas = this.consultaService.items();
    const contagem: Record<string, number> = { agendada: 0, em_andamento: 0, concluida: 0, cancelada: 0 };
    consultas.forEach((c) => (contagem[c.status] = (contagem[c.status] ?? 0) + 1));
    const total = consultas.length || 1;
    return Object.entries(contagem).map(([status, qtd]) => ({ status, qtd, pct: Math.round((qtd / total) * 100) }));
  });

  medicosPorEspecialidade = computed(() => {
    const medicos = this.medicoService.items();
    const mapa = new Map<string, number>();
    medicos.forEach((m) => mapa.set(m.especialidade, (mapa.get(m.especialidade) ?? 0) + 1));
    const total = medicos.length || 1;
    return Array.from(mapa.entries()).map(([especialidade, qtd]) => ({ especialidade, qtd, pct: Math.round((qtd / total) * 100) }));
  });

  statusLabel(status: string): string {
    const mapa: Record<string, string> = { agendada: 'Agendadas', em_andamento: 'Em andamento', concluida: 'Concluídas', cancelada: 'Canceladas' };
    return mapa[status] ?? status;
  }
}
