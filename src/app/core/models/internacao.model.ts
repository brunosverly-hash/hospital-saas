export interface Internacao {
  id: string;
  pacienteId: string;
  leitoId: string;
  medicoResponsavelId: string;
  dataEntrada: string;
  dataSaida?: string;
  diagnostico: string;
  status: 'ativa' | 'finalizada';
  observacoes?: string;
}
