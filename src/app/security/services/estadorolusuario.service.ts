import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { EstadorolusuariosItemResponse } from '@seg/interfaces/estadorolusuario.interface';
import { EstadorolusuarioModel } from '@seg/models/estadorolusuario.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class EstadorolusuarioService {
private http = inject(HttpClient);
//select
selEstadorolusuario(procedureParam: ProcedureParam) 
 : Observable<EstadorolusuariosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<EstadorolusuariosItemResponse>(`${baseUrl}/selseg_tbl_estadorolusuario`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addEstadorolusuario(estadorolusuarioModel: EstadorolusuarioModel): Observable<EstadorolusuariosItemResponse> {
return this.http.post<EstadorolusuariosItemResponse>(`${baseUrl}/addseg_tbl_estadorolusuario/`,estadorolusuarioModel)
.pipe(tap((estadorolusuario) => console.log('Respuesta OK addseg_tbl_estadorolusuario:', estadorolusuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_estadorolusuario – Status:', err.status);
console.error('Error en addseg_tbl_estadorolusuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getEstadorolusuario(estadorolusuarioModel: EstadorolusuarioModel): Observable<EstadorolusuariosItemResponse> {
return this.http.post<EstadorolusuariosItemResponse>(`${baseUrl}/getseg_tbl_estadorolusuario/`,estadorolusuarioModel)
.pipe(tap((estadorolusuario) => console.log('Respuesta OK getseg_tbl_estadorolusuario:', estadorolusuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_estadorolusuario – Status:', err.status);
console.error('Error en getseg_tbl_estadorolusuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updEstadorolusuario(estadorolusuarioModel: EstadorolusuarioModel): Observable<EstadorolusuariosItemResponse> {
return this.http.post<EstadorolusuariosItemResponse>(`${baseUrl}/updseg_tbl_estadorolusuario/`,estadorolusuarioModel)
.pipe(tap((estadorolusuario) => console.log('Respuesta OK updseg_tbl_estadorolusuario:', estadorolusuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_estadorolusuario – Status:', err.status);
console.error('Error en updseg_tbl_estadorolusuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
