import { Component, Input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="loading-wrap">
      <mat-spinner diameter="40"></mat-spinner>
      <p>{{ mensagem }}</p>
    </div>
  `,
  styles: [`
    .loading-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 48px 16px; gap: 12px; color: #64748b; }
  `],
})
export class LoadingSpinnerComponent {
  @Input() mensagem = 'Carregando...';
}
