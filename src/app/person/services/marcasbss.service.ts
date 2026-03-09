import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { MarcasbsssItemResponse } from '@per/interfaces/marcasbss.interface';
import { MarcasbssModel } from '@per/models/marcasbss.model';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class MarcasbssService {
private http = inject(HttpClient);
//select
selMarcasbss(procedureParam: ProcedureParam) 
 : Observable<MarcasbsssItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: 'T',pValor0: 'T',pCampo1: 'T',pValor1: 'T',pCampo2: 'T',pValor2: 'T',pCampo3: 'T',pValor3: 'T',
pCampo4: 'T',pValor4: 'T',pCampo5: 'T',pValor5: 'T',pCampo6: 'T',pValor6: 'T',pCampo7: 'T',pValor7: 'T'
};
//realizar consulta
return this.http.post<MarcasbsssItemResponse>(`${baseUrl}/selper_tbl_marcasbss`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addMarcasbss(marcasbssModel: MarcasbssModel): Observable<MarcasbsssItemResponse> {
return this.http.post<MarcasbsssItemResponse>(`${baseUrl}/addper_tbl_marcasbss/`,marcasbssModel)
.pipe(tap((marcasbss) => console.log('Respuesta OK addper_tbl_marcasbss:', marcasbss)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addper_tbl_marcasbss – Status:', err.status);
console.error('Error en addper_tbl_marcasbss – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getMarcasbss(marcasbssModel: MarcasbssModel): Observable<MarcasbsssItemResponse> {
return this.http.post<MarcasbsssItemResponse>(`${baseUrl}/getper_tbl_marcasbss/`,marcasbssModel)
.pipe(tap((marcasbss) => console.log('Respuesta OK getper_tbl_marcasbss:', marcasbss)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getper_tbl_marcasbss – Status:', err.status);
console.error('Error en getper_tbl_marcasbss – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updMarcasbss(marcasbssModel: MarcasbssModel): Observable<MarcasbsssItemResponse> {
return this.http.post<MarcasbsssItemResponse>(`${baseUrl}/updper_tbl_marcasbss/`,marcasbssModel)
.pipe(tap((marcasbss) => console.log('Respuesta OK updper_tbl_marcasbss:', marcasbss)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updper_tbl_marcasbss – Status:', err.status);
console.error('Error en updper_tbl_marcasbss – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//termina personalizado
}
