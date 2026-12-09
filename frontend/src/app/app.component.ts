import { Component } from '@angular/core';
import { CargaAcademicaComponent } from './features/carga-academica/carga-academica.component';
import { ReporteCargaAcademicaComponent } from './features/reportes/reporte-carga-academica.component';
import { ConsultaSilabosComponent } from './features/silabos/consulta-silabos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CargaAcademicaComponent, ReporteCargaAcademicaComponent, ConsultaSilabosComponent],
  template: '<app-carga-academica /><main class="shell"><app-consulta-silabos /><app-reporte-carga-academica /></main>'
})
export class AppComponent {}
