export type PapelUsuario = 'admin' | 'medico' | 'enfermeiro' | 'recepcionista';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string; // apenas para fins de demonstração (mock auth)
  papel: PapelUsuario;
  ativo: boolean;
  criadoEm: string;
}
