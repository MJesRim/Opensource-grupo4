import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Catalogos } from '../../core/models/carga-academica.model';

export interface SilaboEstado {
  id: number;
  cicloAcademico: string;
  cursoId: number;
  curso: string;
  docenteId: number;
  docente: string;
  estado: 'PENDIENTE' | 'OBSERVADO' | 'APROBADO';
  observaciones: string | null;
  actualizadoEn: string;
}

@Injectable({ providedIn: 'root' })
export class ConsultaSilabosService {
  private http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/silabos`;

  catalogos(): Observable<Catalogos> {
    return this.http.get<Catalogos>(`${environment.apiUrl}/catalogos`);
  }

  consultar(filtros: { ciclo?: string; estado?: string }): Observable<SilaboEstado[]> {
    let params = new HttpParams();
    Object.entries(filtros).forEach(([key, value]) => {
      if (value) params = params.set(key, value);
    });
    return this.http.get<SilaboEstado[]>(this.endpoint, { params });
  }
}
