import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { ReportesItemResponse } from '@seg/interfaces/reporte.interface';
import { ReporteModel } from '@seg/models/reporte.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class ReporteService {
private http = inject(HttpClient);
//select
selReporte(procedureParam: ProcedureParam) 
 : Observable<ReportesItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<ReportesItemResponse>(`${baseUrl}/selseg_tbl_reporte`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addReporte(reporteModel: ReporteModel): Observable<ReportesItemResponse> {
return this.http.post<ReportesItemResponse>(`${baseUrl}/addseg_tbl_reporte/`,reporteModel)
.pipe(tap((reporte) => console.log('Respuesta OK addseg_tbl_reporte:', reporte)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_reporte – Status:', err.status);
console.error('Error en addseg_tbl_reporte – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getReporte(reporteModel: ReporteModel): Observable<ReportesItemResponse> {
return this.http.post<ReportesItemResponse>(`${baseUrl}/getseg_tbl_reporte/`,reporteModel)
.pipe(tap((reporte) => console.log('Respuesta OK getseg_tbl_reporte:', reporte)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_reporte – Status:', err.status);
console.error('Error en getseg_tbl_reporte – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updReporte(reporteModel: ReporteModel): Observable<ReportesItemResponse> {
return this.http.post<ReportesItemResponse>(`${baseUrl}/updseg_tbl_reporte/`,reporteModel)
.pipe(tap((reporte) => console.log('Respuesta OK updseg_tbl_reporte:', reporte)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_reporte – Status:', err.status);
console.error('Error en updseg_tbl_reporte – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
