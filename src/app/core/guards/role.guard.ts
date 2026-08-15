import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { PapelUsuario } from '../models/usuario.model';

export const roleGuard = (papeisPermitidos: PapelUsuario[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.temPermissao(papeisPermitidos)) return true;
    router.navigate(['/dashboard']);
    return false;
  };
};
