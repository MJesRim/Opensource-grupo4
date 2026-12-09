import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Catalogos } from '../../core/models/carga-academica.model';
import { ConsultaSilabosService, SilaboEstado } from './consulta-silabos.service';

@Component({
  selector: 'app-consulta-silabos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card" aria-labelledby="silabos-titulo">
      <div class="list-heading">
        <div><h2 id="silabos-titulo">Seguimiento de sílabos</h2><p>Consulta el estado de revisión y las observaciones por ciclo.</p></div>
        <strong>{{ pendientes }} pendientes · {{ observados }} observados · {{ aprobados }} aprobados</strong>
      </div>
      <div class="filters">
        <label>Ciclo
          <select [value]="ciclo" (change)="cambiarCiclo($event)">
            <option value="">Todos</option>
            <option *ngFor="let opcion of catalogos?.ciclos" [value]="opcion.id">{{ opcion.nombre }}</option>
          </select>
        </label>
        <label>Estado
          <select [value]="estado" (change)="cambiarEstado($event)">
            <option value="">Todos</option><option value="PENDIENTE">Pendiente</option>
            <option value="OBSERVADO">Observado</option><option value="APROBADO">Aprobado</option>
          </select>
        </label>
      </div>
      <p *ngIf="error" role="alert" class="error-banner">{{ error }}</p>
      <p *ngIf="cargando" aria-live="polite">Consultando sílabos…</p>
      <div class="table-wrap" *ngIf="!cargando">
        <table>
          <thead><tr><th>Ciclo</th><th>Curso</th><th>Docente</th><th>Estado</th><th>Observaciones</th><th>Actualizado</th></tr></thead>
          <tbody>
            <tr *ngFor="let silabo of silabos">
              <td>{{ silabo.cicloAcademico }}</td><td>{{ silabo.curso }}</td><td>{{ silabo.docente }}</td>
              <td><span class="status" [class]="'status ' + silabo.estado.toLowerCase()">{{ etiqueta(silabo.estado) }}</span></td>
              <td>{{ silabo.observaciones || '—' }}</td><td>{{ silabo.actualizadoEn | date:'dd/MM/yyyy HH:mm' }}</td>
            </tr>
            <tr *ngIf="!silabos.length"><td colspan="6">No hay sílabos para los filtros seleccionados.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class ConsultaSilabosComponent implements OnInit {
  private api = inject(ConsultaSilabosService);
  catalogos?: Catalogos;
  silabos: SilaboEstado[] = [];
  ciclo = '2026-2';
  estado = '';
  cargando = false;
  error = '';

  get pendientes(): number { return this.silabos.filter(s => s.estado === 'PENDIENTE').length; }
  get observados(): number { return this.silabos.filter(s => s.estado === 'OBSERVADO').length; }
  get aprobados(): number { return this.silabos.filter(s => s.estado === 'APROBADO').length; }

  ngOnInit(): void {
    this.api.catalogos().subscribe({ next: catalogos => this.catalogos = catalogos, error: () => this.error = 'No se pudieron cargar los ciclos académicos.' });
    this.cargar();
  }

  cambiarCiclo(event: Event): void { this.ciclo = (event.target as HTMLSelectElement).value; this.cargar(); }
  cambiarEstado(event: Event): void { this.estado = (event.target as HTMLSelectElement).value; this.cargar(); }
  etiqueta(estado: SilaboEstado['estado']): string { return ({ PENDIENTE: 'Pendiente', OBSERVADO: 'Observado', APROBADO: 'Aprobado' })[estado]; }

  private cargar(): void {
    this.cargando = true;
    this.error = '';
    this.api.consultar({ ciclo: this.ciclo, estado: this.estado }).subscribe({
      next: silabos => { this.silabos = silabos; this.cargando = false; },
      error: () => { this.silabos = []; this.error = 'No se pudo consultar el estado de los sílabos.'; this.cargando = false; }
    });
  }
}
