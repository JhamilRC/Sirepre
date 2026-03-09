import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { SistemasItemResponse } from '@seg/interfaces/sistema.interface';
import { SistemaModel } from '@seg/models/sistema.model';
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class SistemaService {
  private http = inject(HttpClient);
  //select
  selSistema(procedureParam: ProcedureParam)
    : Observable<SistemasItemResponse> {
    //const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
    const body = {
      idusuario: localStorage.getItem('parmid') || '',
      llave: localStorage.getItem('parmtoken') || '',
      pCampo0: 'T', pValor0: 'T', pCampo1: 'T', pValor1: 'T', pCampo2: 'T', pValor2: 'T', pCampo3: 'T', pValor3: 'T',
      pCampo4: 'T', pValor4: 'T', pCampo5: 'T', pValor5: 'T', pCampo6: 'T', pValor6: 'T', pCampo7: 'T', pValor7: 'T'
    };
    //realizar consulta
    return this.http.post<SistemasItemResponse>(`${baseUrl}/selseg_tbl_sistema`, body)
      .pipe(
        //tap(resp => console.log('Respuesta OK:', resp)),
        catchError((err: HttpErrorResponse) => {
          console.error('Status:', err.status);
          console.error('Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        }));
  }

  //realizar add
  addSistema(sistemaModel: SistemaModel): Observable<SistemasItemResponse> {
    return this.http.post<SistemasItemResponse>(`${baseUrl}/addseg_tbl_sistema/`, sistemaModel)
      .pipe(tap((sistema) => console.log('Respuesta OK addseg_tbl_sistema:', sistema)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en addseg_tbl_sistema � Status:', err.status);
          console.error('Error en addseg_tbl_sistema � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina add
  //realizar get
  getSistema(sistemaModel: SistemaModel): Observable<SistemasItemResponse> {
    return this.http.post<SistemasItemResponse>(`${baseUrl}/getseg_tbl_sistema/`, sistemaModel)
      .pipe(tap((sistema) => console.log('Respuesta OK getseg_tbl_sistema:', sistema)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en getseg_tbl_sistema � Status:', err.status);
          console.error('Error en getseg_tbl_sistema � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina get
  //realizar upd
  updSistema(sistemaModel: SistemaModel): Observable<SistemasItemResponse> {
    return this.http.post<SistemasItemResponse>(`${baseUrl}/updseg_tbl_sistema/`, sistemaModel)
      .pipe(tap((sistema) => console.log('Respuesta OK updseg_tbl_sistema:', sistema)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en updseg_tbl_sistema � Status:', err.status);
          console.error('Error en updseg_tbl_sistema � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina update
  //personalizado
  //termina personalizado
}
