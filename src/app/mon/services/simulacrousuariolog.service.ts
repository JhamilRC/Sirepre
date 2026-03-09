import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { SimulacrousuariologsItemResponse } from '@mon/interfaces/simulacrousuariolog.interface';
import { SimulacrousuariologModel } from '@mon/models/simulacrousuariolog.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class SimulacrousuariologService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selSimulacrousuariolog(procedureParam: ProcedureParam) 
 : Observable<SimulacrousuariologsItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/selmon_tbl_simulacrousuariolog`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addSimulacrousuariolog(simulacrousuariologModel: SimulacrousuariologModel): Observable<SimulacrousuariologsItemResponse> {
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/addmon_tbl_simulacrousuariolog/`,this.dataMesa(simulacrousuariologModel))
.pipe(tap((simulacrousuariolog) => console.log('Respuesta OK addmon_tbl_simulacrousuariolog:', simulacrousuariolog)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_simulacrousuariolog – Status:', err.status);
console.error('Error en addmon_tbl_simulacrousuariolog – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getSimulacrousuariolog(simulacrousuariologModel: SimulacrousuariologModel): Observable<SimulacrousuariologsItemResponse> {
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/getmon_tbl_simulacrousuariolog/`,this.dataMesa(simulacrousuariologModel))
.pipe(tap((simulacrousuariolog) => console.log('Respuesta OK getmon_tbl_simulacrousuariolog:', simulacrousuariolog)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacrousuariolog – Status:', err.status);
console.error('Error en getmon_tbl_simulacrousuariolog – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updSimulacrousuariolog(simulacrousuariologModel: SimulacrousuariologModel): Observable<SimulacrousuariologsItemResponse> {
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/updmon_tbl_simulacrousuariolog/`,this.dataMesa(simulacrousuariologModel))
.pipe(tap((simulacrousuariolog) => console.log('Respuesta OK updmon_tbl_simulacrousuariolog:', simulacrousuariolog)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_simulacrousuariolog – Status:', err.status);
console.error('Error en updmon_tbl_simulacrousuariolog – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perSimulacrousuariolog(simulacrousuariologModel: SimulacrousuariologModel): Observable<SimulacrousuariologsItemResponse> {
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/permon_tbl_simulacrousuariolog/`,this.dataMesa(simulacrousuariologModel))
.pipe(tap((simulacrousuariolog) => console.log('Respuesta OK permon_tbl_simulacrousuariolog:', simulacrousuariolog)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_simulacrousuariolog – Status:', err.status);
console.error('Error en permon_tbl_simulacrousuariolog – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: SimulacrousuariologModel): Omit < SimulacrousuariologModel,
'fecha'
>& {
fecha: string;
} {const { 
fecha,
...rest } = model;
const fmt = (d: string | Date) =>this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
return {...rest,
fecha: fmt(fecha),
};}
//termina metodo
//realizar getJSON
getSimulacrousuariologJSON(simulacrousuariologModel: SimulacrousuariologModel): Observable<SimulacrousuariologModel> {
return this.http.post<SimulacrousuariologsItemResponse>(`${baseUrl}/getmon_tbl_simulacrousuariolog/`,this.dataMesa(simulacrousuariologModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new SimulacrousuariologModel(), item[0]);
}),
tap((simulacrousuariolog) => console.log('Respuesta OK getmon_tbl_simulacrousuariolog:', simulacrousuariolog)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacrousuariolog – Status:', err.status);
console.error('Error en getmon_tbl_simulacrousuariolog – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getSimulacrousuariologJSONPorId(id: number): Observable<SimulacrousuariologModel> {
const simulacrousuariologModel: SimulacrousuariologModel = new SimulacrousuariologModel();
simulacrousuariologModel.idsimulacrousuariolog = id;
return this.getSimulacrousuariologJSON(simulacrousuariologModel);
}
//termina getJSON
}
