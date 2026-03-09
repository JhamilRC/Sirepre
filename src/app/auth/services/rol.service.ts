import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { RolModel, RolsResponse } from '../interfaces/rol.interface';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';  //aumentar linea de codigo
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class RolService {
  private http = inject(HttpClient);
  private _token = signal<string | null>(localStorage.getItem('token'));
  //select
  getRol(procedureParam: ProcedureParam)
    : Observable<RolsResponse> { //aumentar la letra s

    const headers = new HttpHeaders({ Authorization: `Bearer ${this._token}`, 'Content-Type': 'application/json' });
    const body = {
      idusuario: localStorage.getItem('parmid') || '', //cambiar la coma por dos puntos
      llave: localStorage.getItem('parmtoken') || '',
      pCampo0: 'T',
      pValor0: 'T',
      pCampo1: 'T',
      pValor1: 'T',
      pCampo2: 'T',
      pValor2: 'T',
      pCampo3: 'T',
      pValor3: 'T',
      pCampo4: 'T',
      pValor4: 'T',
      pCampo5: 'T',
      pValor5: 'T',
      pCampo6: 'T',
      pValor6: 'T',
      pCampo7: 'T',
      pValor7: 'T'
    };
    //realizar consulta
    return this.http.post<RolsResponse>(`${baseUrl}/selseg_tbl_rol`, body, { headers })
      .pipe(tap(resp => console.log('Respuesta OK:', resp)),
        catchError((err: HttpErrorResponse) => {
          console.error('Status:', err.status);
          console.error('Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        }));
  }


}
