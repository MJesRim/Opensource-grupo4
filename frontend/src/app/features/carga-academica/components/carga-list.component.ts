import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Catalogos, CargaAcademica } from '../../../core/models/carga-academica.model';

export interface CargaFilters {
  ciclo?: string;
  sedeId?: number;
  docenteId?: number;
}

@Component({
  selector: 'app-carga-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card load-list-card">
      <div class="list-heading">
        <div><h2>Cargas registradas</h2><p>Filtra los resultados y usa las acciones para actualizar o anular una asignación.</p></div>
        <strong *ngIf="filtros.docenteId!==undefined">Horas asignadas: {{horasDocente}} h</strong>
        <span *ngIf="filtros.docenteId===undefined" class="hours-hint">Selecciona un docente para ver sus horas asignadas.</span>
      </div>
      <div class="filters">
        <label>Ciclo académico
          <select [value]="filtros.ciclo??''" (change)="filter('ciclo',$event)">
            <option value="">Todos los ciclos</option><option *ngFor="let x of catalogos?.ciclos" [value]="x.id">{{x.nombre}}</option>
          </select>
        </label>
        <label>Sede
          <select [value]="filtros.sedeId??''" (change)="filter('sedeId',$event)">
            <option value="">Todas las sedes</option><option *ngFor="let x of catalogos?.sedes" [value]="x.id">{{x.nombre}}</option>
          </select>
        </label>
        <label>Docente
          <select [value]="filtros.docenteId??''" (change)="filter('docenteId',$event)">
            <option value="">Todos los docentes</option><option *ngFor="let x of catalogos?.docentes" [value]="x.id">{{x.nombre}}</option>
          </select>
        </label>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Ciclo</th><th>Horario</th><th>Curso / sección</th><th>Docente</th><th>Sede</th><th>Horas semanales</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr *ngFor="let c of cargas">
              <td>{{c.cicloAcademico}}</td>
              <td>{{diaLabel(c.diaSemana)}} {{hora(c.horaInicio)}}–{{hora(c.horaFin)}}</td>
              <td>{{c.curso}} / {{c.seccion}}</td><td>{{c.docente}}</td><td>{{c.sede}}</td>
              <td><span [class.near-limit]="c.horasAcumuladas>=16">{{c.horasAcumuladas}} h total</span></td>
              <td class="load-actions"><button type="button" (click)="editar.emit(c)">Editar</button><button type="button" class="danger" (click)="anular.emit(c)">Anular</button></td>
            </tr>
            <tr *ngIf="!cargas.length"><td colspan="7" class="empty-state">No se encontraron cargas. Prueba con otros filtros o registra una nueva asignación.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class CargaListComponent {
  @Input() catalogos?: Catalogos;
  @Input() cargas: CargaAcademica[] = [];
  @Output() filtrar = new EventEmitter<CargaFilters>();
  @Output() editar = new EventEmitter<CargaAcademica>();
  @Output() anular = new EventEmitter<CargaAcademica>();
  filtros: CargaFilters = {};

  get horasDocente(): number | string {
    if (this.filtros.docenteId === undefined) return '—';
    return this.cargas.filter(c => c.docenteId === this.filtros.docenteId)
      .reduce((hours, c) => Math.max(hours, c.horasAcumuladas), 0);
  }

  filter(key: keyof CargaFilters, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.filtros = key === 'ciclo'
      ? { ...this.filtros, ciclo: value || undefined }
      : { ...this.filtros, [key]: value ? Number(value) : undefined };
    this.filtrar.emit(this.filtros);
  }

  diaLabel(day: string): string {
    const labels: Record<string, string> = {
      MONDAY: 'Lunes', TUESDAY: 'Martes', WEDNESDAY: 'Miércoles', THURSDAY: 'Jueves',
      FRIDAY: 'Viernes', SATURDAY: 'Sábado', SUNDAY: 'Domingo'
    };
    return labels[day] ?? day;
  }

  hora(time: string): string {
    return time.slice(0, 5);
  }
}
