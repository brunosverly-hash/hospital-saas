import { Injectable } from '@angular/core';
import { CrudBaseService } from './crud-base.service';
import { Leito } from '../models/leito.model';

@Injectable({ providedIn: 'root' })
export class LeitoService extends CrudBaseService<Leito> {
  protected storageKey = 'hsaas_leitos';

  constructor() {
    super();
    this.load(() => {
      const leitos: Leito[] = [];
      const alas: { ala: string; tipo: string; qtd: string }[] = [
        { ala: 'Ala A', tipo: 'Enfermaria', qtd: '4' },
        { ala: 'Ala B', tipo: 'Apartamento', qtd: '3' },
        { ala: 'UTI', tipo: 'UTI', qtd: '2' },
      ];
      let contador = 1;
      for (const grupo of alas) {
        for (let i = 1; i <= Number(grupo.qtd); i++) {
          leitos.push({
            id: this.genId(),
            codigo: `L${String(contador).padStart(2, '0')}`,
            ala: grupo.ala,
            tipo: grupo.tipo,
            status: 'disponivel',
          });
          contador++;
        }
      }
      return leitos;
    });
  }

  marcarStatus(id: string, status: Leito['status']): void {
    this.update(id, { status });
  }

  disponiveis(): Leito[] {
    return this.items().filter((l) => l.status === 'disponivel');
  }
}
