export type StatusConsulta = 'agendada' | 'em_andamento' | 'concluida' | 'cancelada';

export interface Consulta {
  id: string;
  pacienteId: string;
  medicoId: string;
  data: string; // yyyy-MM-dd
  horario: string; // HH:mm
  status: StatusConsulta;
  motivo: string;
  observacoes?: string;
  prontuario?: string;
  criadoEm: string;
}
