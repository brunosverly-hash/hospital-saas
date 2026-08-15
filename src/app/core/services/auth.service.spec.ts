import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    service = TestBed.inject(AuthService);
  });

  it('deve autenticar com credenciais válidas', () => {
    const resultado = service.login('admin@hospital.com', '123456');
    expect(resultado.ok).toBeTrue();
    expect(service.logado()).toBeTrue();
    expect(service.papel()).toBe('admin');
  });

  it('deve rejeitar credenciais inválidas', () => {
    const resultado = service.login('admin@hospital.com', 'senha-errada');
    expect(resultado.ok).toBeFalse();
    expect(service.logado()).toBeFalse();
  });

  it('deve validar permissões de acordo com o papel do usuário', () => {
    service.login('medico@hospital.com', '123456');
    expect(service.temPermissao(['admin', 'medico'])).toBeTrue();
    expect(service.temPermissao(['recepcionista'])).toBeFalse();
  });

  it('deve encerrar a sessão ao fazer logout', () => {
    service.login('admin@hospital.com', '123456');
    service.logout();
    expect(service.logado()).toBeFalse();
    expect(service.usuario()).toBeNull();
  });
});
