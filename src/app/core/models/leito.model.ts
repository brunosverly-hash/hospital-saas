export type StatusLeito = 'disponivel' | 'ocupado' | 'manutencao';

export interface Leito {
  id: string;
  codigo: string;
  ala: string;
  tipo: string; // Enfermaria, UTI, Apartamento
  status: StatusLeito;
}
