import { Injectable } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Departamento } from '../models/departamento.model';

@Injectable({ providedIn: 'root' })
export class DepartamentoService extends CrudBaseService<Departamento> {
  protected storageKey = 'hsaas_departamentos';

  constructor() {
    super();
    this.load(() => [
      { id: 'd1', nome: 'Clínica Geral', descricao: 'Atendimentos gerais' },
      { id: 'd2', nome: 'Cardiologia' },
      { id: 'd3', nome: 'Pediatria' },
      { id: 'd4', nome: 'Ortopedia' },
      { id: 'd5', nome: 'UTI' },
    ]);
  }
}
