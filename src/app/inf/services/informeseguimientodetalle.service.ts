import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { InformeseguimientodetallesItemResponse } from '@inf/interfaces/informeseguimientodetalle.interface';
import { InformeseguimientodetalleModel } from '@inf/models/informeseguimientodetalle.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class InformeseguimientodetalleService {
  private http = inject(HttpClient);
  private datePipe = inject(DatePipe);
  //select
  selInformeseguimientodetalle(procedureParam: ProcedureParam)
    : Observable<InformeseguimientodetallesItemResponse> {
    //const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
    const body = {
      idusuario: localStorage.getItem('parmid') || '',
      llave: localStorage.getItem('parmtoken') || '',
      pCampo0: procedureParam.pCampo0, pValor0: procedureParam.pValor0, pCampo1: procedureParam.pCampo1, pValor1: procedureParam.pValor1, pCampo2: procedureParam.pCampo2, pValor2: procedureParam.pValor2, pCampo3: procedureParam.pCampo3, pValor3: procedureParam.pValor3,
      pCampo4: procedureParam.pCampo4, pValor4: procedureParam.pValor4, pCampo5: procedureParam.pCampo5, pValor5: procedureParam.pValor5, pCampo6: procedureParam.pCampo6, pValor6: procedureParam.pValor6, pCampo7: procedureParam.pCampo7, pValor7: procedureParam.pValor7
    };
    //realizar consulta
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/selinf_tbl_informeseguimientodetalle`, body)
      .pipe(
        //tap(resp => console.log('Respuesta OK:', resp)),
        catchError((err: HttpErrorResponse) => {
          console.error('Status:', err.status);
          console.error('Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        }));
  }

  //realizar add
  addInformeseguimientodetalle(informeseguimientodetalleModel: InformeseguimientodetalleModel): Observable<InformeseguimientodetallesItemResponse> {
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/addinf_tbl_informeseguimientodetalle/`, this.dataMesa(informeseguimientodetalleModel))
      .pipe(tap((informeseguimientodetalle) => console.log('Respuesta OK addinf_tbl_informeseguimientodetalle:', informeseguimientodetalle)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en addinf_tbl_informeseguimientodetalle � Status:', err.status);
          console.error('Error en addinf_tbl_informeseguimientodetalle � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina add
  //realizar get
  getInformeseguimientodetalle(informeseguimientodetalleModel: InformeseguimientodetalleModel): Observable<InformeseguimientodetallesItemResponse> {
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/getinf_tbl_informeseguimientodetalle/`, this.dataMesa(informeseguimientodetalleModel))
      .pipe(tap((informeseguimientodetalle) => console.log('Respuesta OK getinf_tbl_informeseguimientodetalle:', informeseguimientodetalle)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en getinf_tbl_informeseguimientodetalle � Status:', err.status);
          console.error('Error en getinf_tbl_informeseguimientodetalle � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina get
  //realizar upd
  updInformeseguimientodetalle(informeseguimientodetalleModel: InformeseguimientodetalleModel): Observable<InformeseguimientodetallesItemResponse> {
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/updinf_tbl_informeseguimientodetalle/`, this.dataMesa(informeseguimientodetalleModel))
      .pipe(tap((informeseguimientodetalle) => console.log('Respuesta OK updinf_tbl_informeseguimientodetalle:', informeseguimientodetalle)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en updinf_tbl_informeseguimientodetalle � Status:', err.status);
          console.error('Error en updinf_tbl_informeseguimientodetalle � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina update
  //personalizado
  //realizar per
  perInformeseguimientodetalle(informeseguimientodetalleModel: InformeseguimientodetalleModel): Observable<InformeseguimientodetallesItemResponse> {
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/perinf_tbl_informeseguimientodetalle/`, this.dataMesa(informeseguimientodetalleModel))
      .pipe(tap((informeseguimientodetalle) => console.log('Respuesta OK perinf_tbl_informeseguimientodetalle:', informeseguimientodetalle)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en perinf_tbl_informeseguimientodetalle � Status:', err.status);
          console.error('Error en perinf_tbl_informeseguimientodetalle � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina personalizado
  //inicia metodo
  dataMesa(model: InformeseguimientodetalleModel): InformeseguimientodetalleModel { return model; }
  //termina metodo
  //realizar getJSON
  getInformeseguimientodetalleJSON(informeseguimientodetalleModel: InformeseguimientodetalleModel): Observable<InformeseguimientodetalleModel> {
    return this.http.post<InformeseguimientodetallesItemResponse>(`${baseUrl}/getinf_tbl_informeseguimientodetalle/`, this.dataMesa(informeseguimientodetalleModel))
      .pipe(
        map(({ info: { item } }) => {
          if (!item.length) { throw new Error('No se encontr� la " + NombreTablaC + "'); }
          return Object.assign(new InformeseguimientodetalleModel(), item[0]);
        }),
        tap((informeseguimientodetalle) => console.log('Respuesta OK getinf_tbl_informeseguimientodetalle:', informeseguimientodetalle)),
        catchError((err: HttpErrorResponse) => {
          console.error('Error en getinf_tbl_informeseguimientodetalle � Status:', err.status);
          console.error('Error en getinf_tbl_informeseguimientodetalle � Payload:', err.error);
          return throwError(() => new Error(err.error?.error || err.message));
        })
      );
  }
  //termina getJSON
  //realizar getJSONPorId
  getInformeseguimientodetalleJSONPorId(id: number): Observable<InformeseguimientodetalleModel> {
    const informeseguimientodetalleModel: InformeseguimientodetalleModel = new InformeseguimientodetalleModel();
    informeseguimientodetalleModel.idinformeseguimientodetalle = id;
    return this.getInformeseguimientodetalleJSON(informeseguimientodetalleModel);
  }
  //termina getJSON
}
