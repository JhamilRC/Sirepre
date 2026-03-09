import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Usuario_seguridad_usuario_expsItemResponse } from '@seg/interfaces/usuario_seguridad_usuario_exp.interface';
import { Usuario_seguridad_usuario_expModel } from '@seg/models/usuario_seguridad_usuario_exp.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class Usuario_seguridad_usuario_expService {
private http = inject(HttpClient);
//select
selUsuario_seguridad_usuario_exp(procedureParam: ProcedureParam) 
 : Observable<Usuario_seguridad_usuario_expsItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<Usuario_seguridad_usuario_expsItemResponse>(`${baseUrl}/selseg_tbl_usuario_seguridad_usuario_exp`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addUsuario_seguridad_usuario_exp(usuario_seguridad_usuario_expModel: Usuario_seguridad_usuario_expModel): Observable<Usuario_seguridad_usuario_expsItemResponse> {
return this.http.post<Usuario_seguridad_usuario_expsItemResponse>(`${baseUrl}/addseg_tbl_usuario_seguridad_usuario_exp/`,usuario_seguridad_usuario_expModel)
.pipe(tap((usuario_seguridad_usuario_exp) => console.log('Respuesta OK addseg_tbl_usuario_seguridad_usuario_exp:', usuario_seguridad_usuario_exp)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_usuario_seguridad_usuario_exp – Status:', err.status);
console.error('Error en addseg_tbl_usuario_seguridad_usuario_exp – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getUsuario_seguridad_usuario_exp(usuario_seguridad_usuario_expModel: Usuario_seguridad_usuario_expModel): Observable<Usuario_seguridad_usuario_expsItemResponse> {
return this.http.post<Usuario_seguridad_usuario_expsItemResponse>(`${baseUrl}/getseg_tbl_usuario_seguridad_usuario_exp/`,usuario_seguridad_usuario_expModel)
.pipe(tap((usuario_seguridad_usuario_exp) => console.log('Respuesta OK getseg_tbl_usuario_seguridad_usuario_exp:', usuario_seguridad_usuario_exp)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_usuario_seguridad_usuario_exp – Status:', err.status);
console.error('Error en getseg_tbl_usuario_seguridad_usuario_exp – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updUsuario_seguridad_usuario_exp(usuario_seguridad_usuario_expModel: Usuario_seguridad_usuario_expModel): Observable<Usuario_seguridad_usuario_expsItemResponse> {
return this.http.post<Usuario_seguridad_usuario_expsItemResponse>(`${baseUrl}/updseg_tbl_usuario_seguridad_usuario_exp/`,usuario_seguridad_usuario_expModel)
.pipe(tap((usuario_seguridad_usuario_exp) => console.log('Respuesta OK updseg_tbl_usuario_seguridad_usuario_exp:', usuario_seguridad_usuario_exp)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_usuario_seguridad_usuario_exp – Status:', err.status);
console.error('Error en updseg_tbl_usuario_seguridad_usuario_exp – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
