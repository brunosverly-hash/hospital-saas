import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ConsultaService } from '../../core/services/consulta.service';
import { MedicoService } from '../../core/services/medico.service';
import { InternacaoService } from '../../core/services/internacao.service';
import { LeitoService } from '../../core/services/leito.service';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, PageHeaderComponent],
  templateUrl: './relatorios.component.html',
  styleUrl: './relatorios.component.scss',
})
export class RelatoriosComponent {
  consultaService = inject(ConsultaService);
  medicoService = inject(MedicoService);
  internacaoService = inject(InternacaoService);
  leitoService = inject(LeitoService);

  colunasRanking = ['medico', 'consultas', 'concluidas', 'canceladas'];

  rankingMedicos = computed(() => {
    const consultas = this.consultaService.items();
    return this.medicoService.items()
      .map((medico) => {
        const doMedico = consultas.filter((c) => c.medicoId === medico.id);
        return {
          medico: medico.nome,
          consultas: doMedico.length,
          concluidas: doMedico.filter((c) => c.status === 'concluida').length,
          canceladas: doMedico.filter((c) => c.status === 'cancelada').length,
        };
      })
      .sort((a, b) => b.consultas - a.consultas);
  });

  taxaCancelamento = computed(() => {
    const total = this.consultaService.items().length || 1;
    const canceladas = this.consultaService.items().filter((c) => c.status === 'cancelada').length;
    return Math.round((canceladas / total) * 100);
  });

  tempoMedioInternacaoDias = computed(() => {
    const finalizadas = this.internacaoService.items().filter((i) => i.status === 'finalizada' && i.dataSaida);
    if (finalizadas.length === 0) return 0;
    const totalDias = finalizadas.reduce((acc, i) => {
      const dias = (new Date(i.dataSaida!).getTime() - new Date(i.dataEntrada).getTime()) / (1000 * 60 * 60 * 24);
      return acc + dias;
    }, 0);
    return Math.round((totalDias / finalizadas.length) * 10) / 10;
  });

  ocupacaoPorTipo = computed(() => {
    const leitos = this.leitoService.items();
    const tipos = new Map<string, { total: number; ocupados: number }>();
    for (const l of leitos) {
      const atual = tipos.get(l.tipo) ?? { total: 0, ocupados: 0 };
      atual.total++;
      if (l.status === 'ocupado') atual.ocupados++;
      tipos.set(l.tipo, atual);
    }
    return Array.from(tipos.entries()).map(([tipo, valores]) => ({
      tipo, ...valores, pct: valores.total ? Math.round((valores.ocupados / valores.total) * 100) : 0,
    }));
  });
}
