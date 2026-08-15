import { Injectable } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Consulta } from '../models/consulta.model';

export interface NovaConsulta {
  pacienteId: string;
  medicoId: string;
  data: string;
  horario: string;
  motivo: string;
  observacoes?: string;
}

@Injectable({ providedIn: 'root' })
export class ConsultaService extends CrudBaseService<Consulta> {
  protected storageKey = 'hsaas_consultas';

  constructor() {
    super();
    this.load(() => []);
  }

  /**
   * Regra de negócio: um médico não pode ter duas consultas agendadas
   * no mesmo dia e horário.
   */
  possuiConflito(medicoId: string, data: string, horario: string, ignorarId?: string): boolean {
    return this.items().some(
      (c) =>
        c.id !== ignorarId &&
        c.medicoId === medicoId &&
        c.data === data &&
        c.horario === horario &&
        c.status !== 'cancelada'
    );
  }

  agendar(dados: NovaConsulta): { ok: boolean; erro?: string } {
    if (this.possuiConflito(dados.medicoId, dados.data, dados.horario)) {
      return { ok: false, erro: 'Este médico já possui uma consulta agendada neste mesmo horário.' };
    }
    this.create({
      ...dados,
      id: this.genId(),
      status: 'agendada',
      criadoEm: new Date().toISOString(),
    } as Consulta);
    return { ok: true };
  }

  reagendar(id: string, data: string, horario: string): { ok: boolean; erro?: string } {
    const consulta = this.getById(id);
    if (!consulta) return { ok: false, erro: 'Consulta não encontrada.' };
    if (this.possuiConflito(consulta.medicoId, data, horario, id)) {
      return { ok: false, erro: 'Este médico já possui uma consulta agendada neste mesmo horário.' };
    }
    this.update(id, { data, horario });
    return { ok: true };
  }

  concluir(id: string, prontuario: string): void {
    this.update(id, { status: 'concluida', prontuario });
  }

  cancelar(id: string): void {
    this.update(id, { status: 'cancelada' });
  }

  porData(data: string): Consulta[] {
    return this.items().filter((c) => c.data === data);
  }
}
