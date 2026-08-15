import { Injectable } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Medico } from '../models/medico.model';

@Injectable({ providedIn: 'root' })
export class MedicoService extends CrudBaseService<Medico> {
  protected storageKey = 'hsaas_medicos';

  constructor() {
    super();
    this.load(() => [
      { id: 'm1', nome: 'Dr. Carlos Lima', crm: 'CRM-RJ 12345', especialidade: 'Cardiologia', telefone: '(21) 98888-1111', departamentoId: 'd2', ativo: true },
      { id: 'm2', nome: 'Dra. Fernanda Rocha', crm: 'CRM-RJ 23456', especialidade: 'Pediatria', telefone: '(21) 98888-2222', departamentoId: 'd3', ativo: true },
      { id: 'm3', nome: 'Dr. Marcos Vinícius', crm: 'CRM-RJ 34567', especialidade: 'Ortopedia', telefone: '(21) 98888-3333', departamentoId: 'd4', ativo: true },
      { id: 'm4', nome: 'Dra. Patrícia Gomes', crm: 'CRM-RJ 45678', especialidade: 'Clínica Geral', telefone: '(21) 98888-4444', departamentoId: 'd1', ativo: true },
    ]);
  }

  criarMedico(dados: Omit<Medico, 'id'>): void {
    this.create({ ...dados, id: this.genId() } as Medico);
  }
}
