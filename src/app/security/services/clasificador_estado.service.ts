import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';

import { Clasificador_estadoModel } from '@seg/models/clasificador_estado.model';
import { DatePipe } from '@angular/common';
import { Clasificador_estadosItemResponse } from '@seg/interfaces/clasificador_estado.interface';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class Clasificador_estadoService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selClasificador_estado(procedureParam: ProcedureParam) 
 : Observable<Clasificador_estadosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/selseg_tbl_clasificador_estado`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addClasificador_estado(clasificador_estadoModel: Clasificador_estadoModel): Observable<Clasificador_estadosItemResponse> {
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/addseg_tbl_clasificador_estado/`,this.dataMesa(clasificador_estadoModel))
.pipe(tap((clasificador_estado) => console.log('Respuesta OK addseg_tbl_clasificador_estado:', clasificador_estado)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addseg_tbl_clasificador_estado � Status:', err.status);
console.error('Error en addseg_tbl_clasificador_estado � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getClasificador_estado(clasificador_estadoModel: Clasificador_estadoModel): Observable<Clasificador_estadosItemResponse> {
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/getseg_tbl_clasificador_estado/`,this.dataMesa(clasificador_estadoModel))
.pipe(tap((clasificador_estado) => console.log('Respuesta OK getseg_tbl_clasificador_estado:', clasificador_estado)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_clasificador_estado � Status:', err.status);
console.error('Error en getseg_tbl_clasificador_estado � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updClasificador_estado(clasificador_estadoModel: Clasificador_estadoModel): Observable<Clasificador_estadosItemResponse> {
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/updseg_tbl_clasificador_estado/`,this.dataMesa(clasificador_estadoModel))
.pipe(tap((clasificador_estado) => console.log('Respuesta OK updseg_tbl_clasificador_estado:', clasificador_estado)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updseg_tbl_clasificador_estado � Status:', err.status);
console.error('Error en updseg_tbl_clasificador_estado � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perClasificador_estado(clasificador_estadoModel: Clasificador_estadoModel): Observable<Clasificador_estadosItemResponse> {
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/perseg_tbl_clasificador_estado/`,this.dataMesa(clasificador_estadoModel))
.pipe(tap((clasificador_estado) => console.log('Respuesta OK perseg_tbl_clasificador_estado:', clasificador_estado)),
catchError((err: HttpErrorResponse) => {
console.error('Error en perseg_tbl_clasificador_estado � Status:', err.status);
console.error('Error en perseg_tbl_clasificador_estado � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: Clasificador_estadoModel): Clasificador_estadoModel
{ return model;}
//termina metodo
//realizar getJSON
getClasificador_estadoJSON(clasificador_estadoModel: Clasificador_estadoModel): Observable<Clasificador_estadoModel> {
return this.http.post<Clasificador_estadosItemResponse>(`${baseUrl}/getseg_tbl_clasificador_estado/`,this.dataMesa(clasificador_estadoModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontr� la " + NombreTablaC + "');}
return Object.assign(new Clasificador_estadoModel(), item[0]);
}),
tap((clasificador_estado) => console.log('Respuesta OK getseg_tbl_clasificador_estado:', clasificador_estado)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getseg_tbl_clasificador_estado � Status:', err.status);
console.error('Error en getseg_tbl_clasificador_estado � Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getClasificador_estadoJSONPorId(id: number): Observable<Clasificador_estadoModel> {
const clasificador_estadoModel: Clasificador_estadoModel = new Clasificador_estadoModel();
clasificador_estadoModel.idclasificador_estado = id;
return this.getClasificador_estadoJSON(clasificador_estadoModel);
}
//termina getJSON
}
