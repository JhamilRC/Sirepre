import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { EstadousuariosItemResponse } from '@seg/interfaces/estadousuario.interface';
import { EstadousuarioModel } from '@seg/models/estadousuario.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class EstadousuarioService {
private http = inject(HttpClient);
//select
selEstadousuario(procedureParam: ProcedureParam) 
 : Observable<EstadousuariosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<EstadousuariosItemResponse>(`${baseUrl}/selseg_tbl_estadousuario`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addEstadousuario(estadousuarioModel: EstadousuarioModel): Observable<EstadousuariosItemResponse> {
return this.http.post<EstadousuariosItemResponse>(`${baseUrl}/addseg_tbl_estadousuario/`,estadousuarioModel)
.pipe(tap((estadousuario) => console.log('Respuesta OK addseg_tbl_estadousuario:', estadousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_estadousuario – Status:', err.status);
console.error('Error en addseg_tbl_estadousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getEstadousuario(estadousuarioModel: EstadousuarioModel): Observable<EstadousuariosItemResponse> {
return this.http.post<EstadousuariosItemResponse>(`${baseUrl}/getseg_tbl_estadousuario/`,estadousuarioModel)
.pipe(tap((estadousuario) => console.log('Respuesta OK getseg_tbl_estadousuario:', estadousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_estadousuario – Status:', err.status);
console.error('Error en getseg_tbl_estadousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updEstadousuario(estadousuarioModel: EstadousuarioModel): Observable<EstadousuariosItemResponse> {
return this.http.post<EstadousuariosItemResponse>(`${baseUrl}/updseg_tbl_estadousuario/`,estadousuarioModel)
.pipe(tap((estadousuario) => console.log('Respuesta OK updseg_tbl_estadousuario:', estadousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_estadousuario – Status:', err.status);
console.error('Error en updseg_tbl_estadousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
