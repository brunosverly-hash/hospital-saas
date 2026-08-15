import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSidenav } from '@angular/material/sidenav';
import { AuthService } from '../../core/services/auth.service';
import { PapelUsuario } from '../../core/models/usuario.model';

interface ItemMenu {
  rota: string;
  label: string;
  icone: string;
  papeis: PapelUsuario[];
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule, RouterLink, RouterLinkActive, RouterOutlet,
    MatToolbarModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule, MatMenuModule,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  private breakpointObserver = inject(BreakpointObserver);
  auth = inject(AuthService);

  isHandset$ = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map((result) => result.matches),
    shareReplay()
  );
  isHandset = toSignal(this.isHandset$, { initialValue: false });

  fecharSeHandset(sidenav: MatSidenav): void {
    if (this.isHandset()) sidenav.close();
  }

  itensMenu: ItemMenu[] = [
    { rota: '/dashboard', label: 'Dashboard', icone: 'dashboard', papeis: ['admin', 'medico', 'enfermeiro', 'recepcionista'] },
    { rota: '/pacientes', label: 'Pacientes', icone: 'people', papeis: ['admin', 'medico', 'enfermeiro', 'recepcionista'] },
    { rota: '/medicos', label: 'Médicos', icone: 'stethoscope', papeis: ['admin', 'recepcionista'] },
    { rota: '/consultas', label: 'Consultas', icone: 'event_available', papeis: ['admin', 'medico', 'recepcionista'] },
    { rota: '/internacoes', label: 'Internações e Leitos', icone: 'bed', papeis: ['admin', 'medico', 'enfermeiro'] },
    { rota: '/relatorios', label: 'Relatórios', icone: 'insights', papeis: ['admin', 'medico'] },
  ];

  get itensVisiveis(): ItemMenu[] {
    return this.itensMenu.filter((item) => this.auth.temPermissao(item.papeis));
  }

  papelLabel(): string {
    const mapa: Record<PapelUsuario, string> = {
      admin: 'Administrador', medico: 'Médico', enfermeiro: 'Enfermeiro', recepcionista: 'Recepcionista',
    };
    const papel = this.auth.papel();
    return papel ? mapa[papel] : '';
  }

  sair(): void {
    this.auth.logout();
  }
}
