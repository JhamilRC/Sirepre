import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { UsuariosItemResponse } from '@seg/interfaces/usuario.interface';
import { UsuarioModel } from '@seg/models/usuario.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class UsuarioService {
private http = inject(HttpClient);
//select
selUsuario(procedureParam: ProcedureParam)
 : Observable<UsuariosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<UsuariosItemResponse>(`${baseUrl}/selseg_tbl_usuario`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addUsuario(usuarioModel: UsuarioModel): Observable<UsuariosItemResponse> {
return this.http.post<UsuariosItemResponse>(`${baseUrl}/addseg_tbl_usuario/`,usuarioModel)
.pipe(tap((usuario) => console.log('Respuesta OK addseg_tbl_usuario:', usuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_usuario � Status:', err.status);
console.error('Error en addseg_tbl_usuario � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getUsuario(usuarioModel: UsuarioModel): Observable<UsuariosItemResponse> {
return this.http.post<UsuariosItemResponse>(`${baseUrl}/getseg_tbl_usuario/`,usuarioModel)
.pipe(tap((usuario) => console.log('Respuesta OK getseg_tbl_usuario:', usuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_usuario � Status:', err.status);
console.error('Error en getseg_tbl_usuario � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updUsuario(usuarioModel: UsuarioModel): Observable<UsuariosItemResponse> {
return this.http.post<UsuariosItemResponse>(`${baseUrl}/updseg_tbl_usuario/`,usuarioModel)
.pipe(tap((usuario) => console.log('Respuesta OK updseg_tbl_usuario:', usuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_usuario � Status:', err.status);
console.error('Error en updseg_tbl_usuario � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
