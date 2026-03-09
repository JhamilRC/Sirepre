import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { PersonasItemResponse } from '@per/interfaces/persona.interface';
import { PersonaModel } from '@per/models/persona.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class PersonaService {
private http = inject(HttpClient);
//select
selPersona(procedureParam: ProcedureParam)
 : Observable<PersonasItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<PersonasItemResponse>(`${baseUrl}/selper_tbl_persona`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addPersona(personaModel: PersonaModel): Observable<PersonasItemResponse> {
return this.http.post<PersonasItemResponse>(`${baseUrl}/addper_tbl_persona/`,personaModel)
.pipe(tap((persona) => console.log('Respuesta OK addper_tbl_persona:', persona)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addper_tbl_persona � Status:', err.status);
console.error('Error en addper_tbl_persona � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getPersona(personaModel: PersonaModel): Observable<PersonasItemResponse> {
return this.http.post<PersonasItemResponse>(`${baseUrl}/getper_tbl_persona/`,personaModel)
.pipe(tap((persona) => console.log('Respuesta OK getper_tbl_persona:', persona)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getper_tbl_persona � Status:', err.status);
console.error('Error en getper_tbl_persona � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updPersona(personaModel: PersonaModel): Observable<PersonasItemResponse> {
return this.http.post<PersonasItemResponse>(`${baseUrl}/updper_tbl_persona/`,personaModel)
.pipe(tap((persona) => console.log('Respuesta OK updper_tbl_persona:', persona)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updper_tbl_persona � Status:', err.status);
console.error('Error en updper_tbl_persona � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado .
}
