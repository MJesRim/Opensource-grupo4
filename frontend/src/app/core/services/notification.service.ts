import { Injectable, signal } from '@angular/core';

export interface UiNotification {
  message: string;
  type: 'error' | 'success';
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly current = signal<UiNotification | null>(null);
  private timeout?: ReturnType<typeof setTimeout>;

  showError(message: string): void {
    this.show(this.explainError(message), 'error');
  }

  showSuccess(message: string): void {
    this.show(message, 'success');
  }

  dismiss(): void {
    if (this.timeout) clearTimeout(this.timeout);
    this.timeout = undefined;
    this.current.set(null);
  }

  private show(message: string, type: UiNotification['type']): void {
    if (this.timeout) clearTimeout(this.timeout);
    this.current.set({ message, type });
    this.timeout = setTimeout(() => {
      this.current.set(null);
      this.timeout = undefined;
    }, 6000);
  }

  private explainError(message: string): string {
    if (/failed to fetch|connection refused|no se pudo conectar/i.test(message)) {
      return 'No se pudo conectar con el servidor. Verifica que el backend esté iniciado e inténtalo de nuevo.';
    }
    if (/error interno del servidor/i.test(message)) {
      return 'Ocurrió un error inesperado al procesar la solicitud. Inténtalo de nuevo y contacta al administrador si continúa.';
    }
    const specialty = message.match(/el curso requiere (.+?) y el docente tiene (.+?)(?:\.|$)/i);
    if (/especialidad incompatible/i.test(message) && specialty) {
      return `No se puede asignar este docente a ese curso: el curso requiere ${specialty[1]} y el docente tiene ${specialty[2]}. Cambia el curso o el docente.`;
    }
    if (/cruce horario/i.test(message)) {
      return 'El docente ya tiene otra clase en ese horario. Elige un horario disponible.';
    }
    if (/fuera de disponibilidad/i.test(message)) {
      return 'El docente no tiene disponibilidad para ese día, horario y sede. Revisa su disponibilidad e inténtalo de nuevo.';
    }
    if (/tiempo de traslado insuficiente/i.test(message)) {
      return 'No hay suficiente tiempo para trasladarse entre sedes. Deja al menos 60 minutos entre clases.';
    }
    if (/máximo de \d+ horas semanales/i.test(message)) {
      return 'Esta asignación supera el máximo de horas semanales del docente. Reduce su carga o elige otro docente.';
    }
    return message;
  }
}
