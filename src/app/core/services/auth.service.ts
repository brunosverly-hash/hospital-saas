import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario, PapelUsuario } from '../models/usuario.model';
import { LocalStorageUtil } from './local-storage.util';

const USERS_KEY = 'hsaas_usuarios';
const SESSION_KEY = 'hsaas_sessao';

const USUARIOS_SEED: Usuario[] = [
  { id: 'u1', nome: 'Ana Souza', email: 'admin@hospital.com', senha: '123456', papel: 'admin', ativo: true, criadoEm: new Date().toISOString() },
  { id: 'u2', nome: 'Dr. Carlos Lima', email: 'medico@hospital.com', senha: '123456', papel: 'medico', ativo: true, criadoEm: new Date().toISOString() },
  { id: 'u3', nome: 'Enf. Bruna Alves', email: 'enfermeiro@hospital.com', senha: '123456', papel: 'enfermeiro', ativo: true, criadoEm: new Date().toISOString() },
  { id: 'u4', nome: 'Rafael Nunes', email: 'recepcao@hospital.com', senha: '123456', papel: 'recepcionista', ativo: true, criadoEm: new Date().toISOString() },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _usuario = signal<Usuario | null>(this.restoreSession());
  readonly usuario = this._usuario.asReadonly();
  readonly logado = computed(() => this._usuario() !== null);
  readonly papel = computed<PapelUsuario | null>(() => this._usuario()?.papel ?? null);

  constructor(private router: Router) {
    if (LocalStorageUtil.read<Usuario[] | null>(USERS_KEY, null as any) === null) {
      LocalStorageUtil.write(USERS_KEY, USUARIOS_SEED);
    }
  }

  private restoreSession(): Usuario | null {
    return LocalStorageUtil.read<Usuario | null>(SESSION_KEY, null);
  }

  login(email: string, senha: string): { ok: boolean; erro?: string } {
    const usuarios = LocalStorageUtil.read<Usuario[]>(USERS_KEY, USUARIOS_SEED);
    const encontrado = usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha);
    if (!encontrado) {
      return { ok: false, erro: 'E-mail ou senha inválidos.' };
    }
    if (!encontrado.ativo) {
      return { ok: false, erro: 'Usuário inativo. Contate o administrador.' };
    }
    this._usuario.set(encontrado);
    LocalStorageUtil.write(SESSION_KEY, encontrado);
    return { ok: true };
  }

  logout(): void {
    this._usuario.set(null);
    localStorage.removeItem(SESSION_KEY);
    this.router.navigate(['/login']);
  }

  listarUsuarios(): Usuario[] {
    return LocalStorageUtil.read<Usuario[]>(USERS_KEY, USUARIOS_SEED);
  }

  temPermissao(papeis: PapelUsuario[]): boolean {
    const atual = this.papel();
    return atual !== null && papeis.includes(atual);
  }
}
