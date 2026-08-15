export interface Paciente {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  email?: string;
  endereco?: string;
  tipoSanguineo?: string;
  alergias?: string;
  convenio?: string;
  criadoEm: string;
}
