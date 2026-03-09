import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { SimulacrousuariosItemResponse } from '@mon/interfaces/simulacrousuario.interface';
import { SimulacrousuarioModel } from '@mon/models/simulacrousuario.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class SimulacrousuarioService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selSimulacrousuario(procedureParam: ProcedureParam) 
 : Observable<SimulacrousuariosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/selmon_tbl_simulacrousuario`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addSimulacrousuario(simulacrousuarioModel: SimulacrousuarioModel): Observable<SimulacrousuariosItemResponse> {
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/addmon_tbl_simulacrousuario/`,this.dataMesa(simulacrousuarioModel))
.pipe(tap((simulacrousuario) => console.log('Respuesta OK addmon_tbl_simulacrousuario:', simulacrousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_simulacrousuario – Status:', err.status);
console.error('Error en addmon_tbl_simulacrousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getSimulacrousuario(simulacrousuarioModel: SimulacrousuarioModel): Observable<SimulacrousuariosItemResponse> {
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/getmon_tbl_simulacrousuario/`,this.dataMesa(simulacrousuarioModel))
.pipe(tap((simulacrousuario) => console.log('Respuesta OK getmon_tbl_simulacrousuario:', simulacrousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacrousuario – Status:', err.status);
console.error('Error en getmon_tbl_simulacrousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updSimulacrousuario(simulacrousuarioModel: SimulacrousuarioModel): Observable<SimulacrousuariosItemResponse> {
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/updmon_tbl_simulacrousuario/`,this.dataMesa(simulacrousuarioModel))
.pipe(tap((simulacrousuario) => console.log('Respuesta OK updmon_tbl_simulacrousuario:', simulacrousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_simulacrousuario – Status:', err.status);
console.error('Error en updmon_tbl_simulacrousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perSimulacrousuario(simulacrousuarioModel: SimulacrousuarioModel): Observable<SimulacrousuariosItemResponse> {
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/permon_tbl_simulacrousuario/`,this.dataMesa(simulacrousuarioModel))
.pipe(tap((simulacrousuario) => console.log('Respuesta OK permon_tbl_simulacrousuario:', simulacrousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_simulacrousuario – Status:', err.status);
console.error('Error en permon_tbl_simulacrousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: SimulacrousuarioModel): Omit < SimulacrousuarioModel,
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
getSimulacrousuarioJSON(simulacrousuarioModel: SimulacrousuarioModel): Observable<SimulacrousuarioModel> {
return this.http.post<SimulacrousuariosItemResponse>(`${baseUrl}/getmon_tbl_simulacrousuario/`,this.dataMesa(simulacrousuarioModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new SimulacrousuarioModel(), item[0]);
}),
tap((simulacrousuario) => console.log('Respuesta OK getmon_tbl_simulacrousuario:', simulacrousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_simulacrousuario – Status:', err.status);
console.error('Error en getmon_tbl_simulacrousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getSimulacrousuarioJSONPorId(id: number): Observable<SimulacrousuarioModel> {
const simulacrousuarioModel: SimulacrousuarioModel = new SimulacrousuarioModel();
simulacrousuarioModel.idsimulacrousuario = id;
return this.getSimulacrousuarioJSON(simulacrousuarioModel);
}
//termina getJSON
}
