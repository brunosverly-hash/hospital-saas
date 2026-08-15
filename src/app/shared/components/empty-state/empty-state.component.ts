import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="empty-state">
      <mat-icon>{{ icone }}</mat-icon>
      <p class="titulo">{{ titulo }}</p>
      <p class="mensagem">{{ mensagem }}</p>
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 48px 16px; color: var(--mdc-theme-text-secondary, #64748b); text-align: center; }
    mat-icon { font-size: 48px; width: 48px; height: 48px; opacity: 0.5; margin-bottom: 8px; }
    .titulo { font-weight: 600; font-size: 16px; margin: 4px 0; color: #334155; }
    .mensagem { font-size: 14px; max-width: 320px; }
  `],
})
export class EmptyStateComponent {
  @Input() icone = 'inbox';
  @Input() titulo = 'Nada por aqui';
  @Input() mensagem = 'Nenhum registro encontrado.';
}
