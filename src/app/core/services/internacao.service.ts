import { Injectable, inject } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Internacao } from '../models/internacao.model';
import { LeitoService } from './leito.service';

export interface NovaInternacao {
  pacienteId: string;
  leitoId: string;
  medicoResponsavelId: string;
  diagnostico: string;
  observacoes?: string;
}

@Injectable({ providedIn: 'root' })
export class InternacaoService extends CrudBaseService<Internacao> {
  protected storageKey = 'hsaas_internacoes';
  private leitoService = inject(LeitoService);

  constructor() {
    super();
    this.load(() => []);
  }

  /**
   * Regra de negócio: não é possível internar um paciente em um leito
   * que não esteja disponível.
   */
  internar(dados: NovaInternacao): { ok: boolean; erro?: string } {
    const leito = this.leitoService.getById(dados.leitoId);
    if (!leito) return { ok: false, erro: 'Leito não encontrado.' };
    if (leito.status !== 'disponivel') {
      return { ok: false, erro: 'Este leito não está disponível para internação.' };
    }
    this.create({
      ...dados,
      id: this.genId(),
      dataEntrada: new Date().toISOString(),
      status: 'ativa',
    } as Internacao);
    this.leitoService.marcarStatus(dados.leitoId, 'ocupado');
    return { ok: true };
  }

  darAlta(id: string): void {
    const internacao = this.getById(id);
    if (!internacao) return;
    this.update(id, { status: 'finalizada', dataSaida: new Date().toISOString() });
    this.leitoService.marcarStatus(internacao.leitoId, 'disponivel');
  }

  ativas(): Internacao[] {
    return this.items().filter((i) => i.status === 'ativa');
  }
}
