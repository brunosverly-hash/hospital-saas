import { TestBed } from '@angular/core/testing';
import { InternacaoService } from './internacao.service';
import { LeitoService } from './leito.service';

describe('InternacaoService', () => {
  let internacaoService: InternacaoService;
  let leitoService: LeitoService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    internacaoService = TestBed.inject(InternacaoService);
    leitoService = TestBed.inject(LeitoService);
  });

  it('deve internar um paciente em um leito disponível e ocupar o leito', () => {
    leitoService.create({ id: 'leito-1', codigo: 'L01', ala: 'Ala A', tipo: 'Enfermaria', status: 'disponivel' });

    const resultado = internacaoService.internar({
      pacienteId: 'p1', leitoId: 'leito-1', medicoResponsavelId: 'm1', diagnostico: 'Observação clínica',
    });

    expect(resultado.ok).toBeTrue();
    expect(leitoService.getById('leito-1')?.status).toBe('ocupado');
    expect(internacaoService.ativas().length).toBe(1);
  });

  it('não deve permitir internar em um leito já ocupado', () => {
    leitoService.create({ id: 'leito-2', codigo: 'L02', ala: 'Ala A', tipo: 'Enfermaria', status: 'ocupado' });

    const resultado = internacaoService.internar({
      pacienteId: 'p1', leitoId: 'leito-2', medicoResponsavelId: 'm1', diagnostico: 'Observação clínica',
    });

    expect(resultado.ok).toBeFalse();
    expect(resultado.erro).toContain('não está disponível');
    expect(internacaoService.ativas().length).toBe(0);
  });

  it('deve liberar o leito ao dar alta ao paciente', () => {
    leitoService.create({ id: 'leito-3', codigo: 'L03', ala: 'Ala A', tipo: 'Enfermaria', status: 'disponivel' });
    internacaoService.internar({ pacienteId: 'p1', leitoId: 'leito-3', medicoResponsavelId: 'm1', diagnostico: 'Diagnóstico' });
    const internacaoId = internacaoService.ativas()[0].id;

    internacaoService.darAlta(internacaoId);

    expect(leitoService.getById('leito-3')?.status).toBe('disponivel');
    expect(internacaoService.getById(internacaoId)?.status).toBe('finalizada');
    expect(internacaoService.ativas().length).toBe(0);
  });
});
