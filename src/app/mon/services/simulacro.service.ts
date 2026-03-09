import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { SimulacrosItemResponse } from '@mon/interfaces/simulacro.interface';
import { SimulacroModel } from '@mon/models/simulacro.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class SimulacroService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selSimulacro(procedureParam: ProcedureParam) 
 : Observable<SimulacrosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/selmon_tbl_simulacro`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addSimulacro(simulacroModel: SimulacroModel): Observable<SimulacrosItemResponse> {
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/addmon_tbl_simulacro/`,this.dataMesa(simulacroModel))
.pipe(tap((simulacro) => console.log('Respuesta OK addmon_tbl_simulacro:', simulacro)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_simulacro – Status:', err.status);
console.error('Error en addmon_tbl_simulacro – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getSimulacro(simulacroModel: SimulacroModel): Observable<SimulacrosItemResponse> {
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/getmon_tbl_simulacro/`,this.dataMesa(simulacroModel))
.pipe(tap((simulacro) => console.log('Respuesta OK getmon_tbl_simulacro:', simulacro)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacro – Status:', err.status);
console.error('Error en getmon_tbl_simulacro – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updSimulacro(simulacroModel: SimulacroModel): Observable<SimulacrosItemResponse> {
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/updmon_tbl_simulacro/`,this.dataMesa(simulacroModel))
.pipe(tap((simulacro) => console.log('Respuesta OK updmon_tbl_simulacro:', simulacro)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_simulacro – Status:', err.status);
console.error('Error en updmon_tbl_simulacro – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perSimulacro(simulacroModel: SimulacroModel): Observable<SimulacrosItemResponse> {
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/permon_tbl_simulacro/`,this.dataMesa(simulacroModel))
.pipe(tap((simulacro) => console.log('Respuesta OK permon_tbl_simulacro:', simulacro)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_simulacro – Status:', err.status);
console.error('Error en permon_tbl_simulacro – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: SimulacroModel): Omit < SimulacroModel,
'fechahora'
>& {
fechahora: string;
} {const { 
fechahora,
...rest } = model;
const fmt = (d: string | Date) =>this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
return {...rest,
fechahora: fmt(fechahora),
};}
//termina metodo
//realizar getJSON
getSimulacroJSON(simulacroModel: SimulacroModel): Observable<SimulacroModel> {
return this.http.post<SimulacrosItemResponse>(`${baseUrl}/getmon_tbl_simulacro/`,this.dataMesa(simulacroModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new SimulacroModel(), item[0]);
}),
tap((simulacro) => console.log('Respuesta OK getmon_tbl_simulacro:', simulacro)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacro – Status:', err.status);
console.error('Error en getmon_tbl_simulacro – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getSimulacroJSONPorId(id: number): Observable<SimulacroModel> {
const simulacroModel: SimulacroModel = new SimulacroModel();
simulacroModel.idsimulacro = id;
return this.getSimulacroJSON(simulacroModel);
}
//termina getJSON
}
