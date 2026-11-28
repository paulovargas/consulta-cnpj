import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Empresa } from '../../features/consulta-cnpj/models/empresa.model';

@Injectable({ providedIn: 'root' })
export class ConsultaCnpjService {
  private readonly http = inject(HttpClient);

  consultar(cnpj: string): Observable<Empresa> {
    if (!API_CONFIG.consultaWsUrl) {
      return throwError(() => new Error('Configure o endpoint da Consulta WS em core/config/api.config.ts.'));
    }

    return this.http.get<Empresa>(`${API_CONFIG.consultaWsUrl}/${cnpj}`);
  }
}
