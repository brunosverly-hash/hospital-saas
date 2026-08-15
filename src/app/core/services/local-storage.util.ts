// Utilitário simples para persistência local (simula a camada de dados do SaaS).
export class LocalStorageUtil {
  static read<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  static write<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
}
