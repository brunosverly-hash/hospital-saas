import { signal, computed } from '@angular/core';
import { LocalStorageUtil } from './local-storage.util';

/**
 * Serviço base genérico que simula uma camada de persistência/API para as
 * entidades do sistema. Centraliza o tratamento de estados (loading, error,
 * dados, vazio) para que todas as telas reajam de forma consistente.
 */
export abstract class CrudBaseService<T extends { id: string }> {
  protected abstract storageKey: string;

  private readonly _items = signal<T[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isEmpty = computed(() => !this._loading() && !this._error() && this._items().length === 0);

  protected load(seed: () => T[]): void {
    this._loading.set(true);
    this._error.set(null);
    // Simula uma pequena latência de rede, como em uma API real.
    setTimeout(() => {
      try {
        const existing = LocalStorageUtil.read<T[] | null>(this.storageKey, null as any);
        if (existing === null) {
          const seeded = seed();
          LocalStorageUtil.write(this.storageKey, seeded);
          this._items.set(seeded);
        } else {
          this._items.set(existing);
        }
      } catch (e) {
        this._error.set('Não foi possível carregar os dados. Tente novamente.');
      } finally {
        this._loading.set(false);
      }
    }, 150);
  }

  protected persist(items: T[]): void {
    this._items.set(items);
    LocalStorageUtil.write(this.storageKey, items);
  }

  getById(id: string): T | undefined {
    return this._items().find((i) => i.id === id);
  }

  create(item: T): void {
    this.persist([...this._items(), item]);
  }

  update(id: string, changes: Partial<T>): void {
    this.persist(this._items().map((i) => (i.id === id ? { ...i, ...changes } : i)));
  }

  remove(id: string): void {
    this.persist(this._items().filter((i) => i.id !== id));
  }

  protected genId(): string {
    return crypto.randomUUID();
  }
}
