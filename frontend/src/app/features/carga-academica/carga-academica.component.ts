import { Component,OnInit,Input,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CargaAcademicaService } from '../../core/services/carga-academica.service';
import { CargaAcademica,CargaAcademicaRequest,Catalogos } from '../../core/models/carga-academica.model';
import { CargaFormComponent } from './components/carga-form.component';
import { CargaListComponent, CargaFilters } from './components/carga-list.component';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector:'app-carga-academica',
  standalone:true,
  imports:[CommonModule,CargaFormComponent,CargaListComponent],
  template:`<main class="shell">
    <p class="workflow-note">{{modo==='nueva'?'Completa el formulario; el sistema validará disponibilidad, especialidad, cruces, traslado y horas semanales antes de guardar.':'Filtra por ciclo, sede o docente. Edita una asignación para corregirla o anúlala si ya no corresponde.'}}</p>
    <app-carga-form *ngIf="modo==='nueva'||seleccionada" [catalogos]="catalogos" [editando]="seleccionada" (guardar)="guardar($event)" (cancelar)="seleccionada=undefined"></app-carga-form>
    <app-carga-list [catalogos]="catalogos" [cargas]="cargas" (filtrar)="filtrar($event)" (editar)="seleccionar($event)" (anular)="anular($event)"></app-carga-list>
  </main>`
})
export class CargaAcademicaComponent implements OnInit {
  private api=inject(CargaAcademicaService);
  private notifications=inject(NotificationService);
  @Input() modo:'nueva'|'consultar'='nueva';
  catalogos?:Catalogos;cargas:CargaAcademica[]=[];seleccionada?:CargaAcademica;filtros:CargaFilters={};
  ngOnInit(){this.api.catalogos().subscribe({next:x=>this.catalogos=x,error:e=>this.notifications.showError(e.message)});this.load()}
  load(){this.api.list(this.filtros).subscribe({next:x=>this.cargas=x,error:e=>this.notifications.showError(e.message)})}
  filtrar(f:CargaFilters){this.filtros=f;this.load()}
  seleccionar(c:CargaAcademica){this.seleccionada=c;}
  guardar(r:CargaAcademicaRequest){this.api.save(r,this.seleccionada?.id).subscribe({next:()=>{this.seleccionada=undefined;this.notifications.showSuccess('Carga académica guardada.');this.load()},error:e=>this.notifications.showError(e.message)})}
  anular(c:CargaAcademica){if(confirm(`¿Anular la carga de ${c.curso}, sección ${c.seccion}?`))this.api.remove(c.id).subscribe({next:()=>{this.notifications.showSuccess('Carga académica anulada.');this.load()},error:e=>this.notifications.showError(e.message)})}
}
