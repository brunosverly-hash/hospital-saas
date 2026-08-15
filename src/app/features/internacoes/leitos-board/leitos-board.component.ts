import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { LeitoService } from '../../../core/services/leito.service';

@Component({
  selector: 'app-leitos-board',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './leitos-board.component.html',
  styleUrl: './leitos-board.component.scss',
})
export class LeitosBoardComponent {
  leitoService = inject(LeitoService);

  alas = computed(() => {
    const grupos = new Map<string, ReturnType<typeof this.leitoService.items>>();
    for (const leito of this.leitoService.items()) {
      const lista = grupos.get(leito.ala) ?? [];
      lista.push(leito);
      grupos.set(leito.ala, lista as any);
    }
    return Array.from(grupos.entries()).map(([ala, leitos]) => ({ ala, leitos }));
  });
}
