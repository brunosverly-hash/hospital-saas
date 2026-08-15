import { TestBed } from '@angular/core/testing';
import { ConsultaService } from './consulta.service';

describe('ConsultaService', () => {
  let service: ConsultaService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsultaService);
  });

  it('deve agendar uma consulta com sucesso quando não há conflito', () => {
    const resultado = service.agendar({
      pacienteId: 'p1', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Check-up',
    });
    expect(resultado.ok).toBeTrue();
    expect(service.items().length).toBe(1);
  });

  it('não deve permitir dois agendamentos para o mesmo médico no mesmo horário', () => {
    service.agendar({ pacienteId: 'p1', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 1' });
    const resultado = service.agendar({ pacienteId: 'p2', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 2' });

    expect(resultado.ok).toBeFalse();
    expect(resultado.erro).toContain('já possui uma consulta');
    expect(service.items().length).toBe(1);
  });

  it('deve permitir o mesmo horário para médicos diferentes', () => {
    service.agendar({ pacienteId: 'p1', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 1' });
    const resultado = service.agendar({ pacienteId: 'p2', medicoId: 'm2', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 2' });

    expect(resultado.ok).toBeTrue();
    expect(service.items().length).toBe(2);
  });

  it('deve permitir reagendar uma consulta cancelada para o mesmo horário', () => {
    service.agendar({ pacienteId: 'p1', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 1' });
    const id = service.items()[0].id;
    service.cancelar(id);

    const resultado = service.agendar({ pacienteId: 'p2', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 2' });
    expect(resultado.ok).toBeTrue();
  });

  it('deve concluir uma consulta e registrar o prontuário', () => {
    service.agendar({ pacienteId: 'p1', medicoId: 'm1', data: '2026-08-20', horario: '09:00', motivo: 'Consulta 1' });
    const id = service.items()[0].id;
    service.concluir(id, 'Paciente sem queixas.');

    const consulta = service.getById(id);
    expect(consulta?.status).toBe('concluida');
    expect(consulta?.prontuario).toBe('Paciente sem queixas.');
  });
});
