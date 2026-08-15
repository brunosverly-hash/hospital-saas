import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div>
        <h1>{{ titulo }}</h1>
        <p *ngIf="subtitulo">{{ subtitulo }}</p>
      </div>
      <div class="actions"><ng-content></ng-content></div>
    </div>
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap;
      gap: 12px; margin-bottom: 20px; }
    h1 { font-size: 22px; font-weight: 700; margin: 0; color: #1e293b; }
    p { margin: 4px 0 0; color: #64748b; font-size: 14px; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  `],
})
export class PageHeaderComponent {
  @Input() titulo = '';
  @Input() subtitulo = '';
}
