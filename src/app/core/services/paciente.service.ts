import { Injectable } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Paciente } from '../models/paciente.model';

@Injectable({ providedIn: 'root' })
export class PacienteService extends CrudBaseService<Paciente> {
  protected storageKey = 'hsaas_pacientes';

  constructor() {
    super();
    this.load(() => [
      {
        id: this.genId(), nome: 'Maria Fernandes', cpf: '111.222.333-44', dataNascimento: '1985-04-12',
        telefone: '(21) 99111-2233', email: 'maria.f@email.com', tipoSanguineo: 'O+', convenio: 'Unimed',
        criadoEm: new Date().toISOString(),
      },
      {
        id: this.genId(), nome: 'João Pedro Alves', cpf: '222.333.444-55', dataNascimento: '1990-09-01',
        telefone: '(21) 99222-3344', email: 'joao.p@email.com', tipoSanguineo: 'A-', alergias: 'Dipirona',
        criadoEm: new Date().toISOString(),
      },
      {
        id: this.genId(), nome: 'Luiza Cardoso', cpf: '333.444.555-66', dataNascimento: '1978-12-20',
        telefone: '(21) 99333-4455', convenio: 'Particular', criadoEm: new Date().toISOString(),
      },
    ]);
  }

  criarPaciente(dados: Omit<Paciente, 'id' | 'criadoEm'>): void {
    this.create({ ...dados, id: this.genId(), criadoEm: new Date().toISOString() } as Paciente);
  }

  buscarPorTexto(texto: string): Paciente[] {
    const t = texto.trim().toLowerCase();
    if (!t) return this.items();
    return this.items().filter((p) => p.nome.toLowerCase().includes(t) || p.cpf.includes(t));
  }
}
