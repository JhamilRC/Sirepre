import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { TareamonitoreosItemResponse } from '@mon/interfaces/tareamonitoreo.interface';
import { TareamonitoreoModel } from '@mon/models/tareamonitoreo.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class TareamonitoreoService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selTareamonitoreo(procedureParam: ProcedureParam) 
 : Observable<TareamonitoreosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/selmon_tbl_tareamonitoreo`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addTareamonitoreo(tareamonitoreoModel: TareamonitoreoModel): Observable<TareamonitoreosItemResponse> {
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/addmon_tbl_tareamonitoreo/`,this.dataMesa(tareamonitoreoModel))
.pipe(tap((tareamonitoreo) => console.log('Respuesta OK addmon_tbl_tareamonitoreo:', tareamonitoreo)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_tareamonitoreo – Status:', err.status);
console.error('Error en addmon_tbl_tareamonitoreo – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getTareamonitoreo(tareamonitoreoModel: TareamonitoreoModel): Observable<TareamonitoreosItemResponse> {
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/getmon_tbl_tareamonitoreo/`,this.dataMesa(tareamonitoreoModel))
.pipe(tap((tareamonitoreo) => console.log('Respuesta OK getmon_tbl_tareamonitoreo:', tareamonitoreo)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_tareamonitoreo – Status:', err.status);
console.error('Error en getmon_tbl_tareamonitoreo – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updTareamonitoreo(tareamonitoreoModel: TareamonitoreoModel): Observable<TareamonitoreosItemResponse> {
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/updmon_tbl_tareamonitoreo/`,this.dataMesa(tareamonitoreoModel))
.pipe(tap((tareamonitoreo) => console.log('Respuesta OK updmon_tbl_tareamonitoreo:', tareamonitoreo)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_tareamonitoreo – Status:', err.status);
console.error('Error en updmon_tbl_tareamonitoreo – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perTareamonitoreo(tareamonitoreoModel: TareamonitoreoModel): Observable<TareamonitoreosItemResponse> {
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/permon_tbl_tareamonitoreo/`,this.dataMesa(tareamonitoreoModel))
.pipe(tap((tareamonitoreo) => console.log('Respuesta OK permon_tbl_tareamonitoreo:', tareamonitoreo)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_tareamonitoreo – Status:', err.status);
console.error('Error en permon_tbl_tareamonitoreo – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: TareamonitoreoModel): Omit < TareamonitoreoModel,
'fechainicio'
| 'fechafin'
>& {
fechainicio: string;
fechafin: string;
} {const { 
fechainicio,
fechafin,
...rest } = model;
const fmt = (d: string | Date) =>this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
return {...rest,
fechainicio: fmt(fechainicio),
fechafin: fmt(fechafin),
};}
//termina metodo
//realizar getJSON
getTareamonitoreoJSON(tareamonitoreoModel: TareamonitoreoModel): Observable<TareamonitoreoModel> {
return this.http.post<TareamonitoreosItemResponse>(`${baseUrl}/getmon_tbl_tareamonitoreo/`,this.dataMesa(tareamonitoreoModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new TareamonitoreoModel(), item[0]);
}),
tap((tareamonitoreo) => console.log('Respuesta OK getmon_tbl_tareamonitoreo:', tareamonitoreo)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_tareamonitoreo – Status:', err.status);
console.error('Error en getmon_tbl_tareamonitoreo – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getTareamonitoreoJSONPorId(id: number): Observable<TareamonitoreoModel> {
const tareamonitoreoModel: TareamonitoreoModel = new TareamonitoreoModel();
tareamonitoreoModel.idtareamonitoreo = id;
return this.getTareamonitoreoJSON(tareamonitoreoModel);
}
//termina getJSON
}
