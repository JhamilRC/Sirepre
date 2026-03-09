import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { RequisitousuariosItemResponse } from '@mon/interfaces/requisitousuario.interface';
import { RequisitousuarioModel } from '@mon/models/requisitousuario.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class RequisitousuarioService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selRequisitousuario(procedureParam: ProcedureParam) 
 : Observable<RequisitousuariosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/selmon_tbl_requisitousuario`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addRequisitousuario(requisitousuarioModel: RequisitousuarioModel): Observable<RequisitousuariosItemResponse> {
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/addmon_tbl_requisitousuario/`,this.dataMesa(requisitousuarioModel))
.pipe(tap((requisitousuario) => console.log('Respuesta OK addmon_tbl_requisitousuario:', requisitousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_requisitousuario – Status:', err.status);
console.error('Error en addmon_tbl_requisitousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getRequisitousuario(requisitousuarioModel: RequisitousuarioModel): Observable<RequisitousuariosItemResponse> {
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/getmon_tbl_requisitousuario/`,this.dataMesa(requisitousuarioModel))
.pipe(tap((requisitousuario) => console.log('Respuesta OK getmon_tbl_requisitousuario:', requisitousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_requisitousuario – Status:', err.status);
console.error('Error en getmon_tbl_requisitousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updRequisitousuario(requisitousuarioModel: RequisitousuarioModel): Observable<RequisitousuariosItemResponse> {
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/updmon_tbl_requisitousuario/`,this.dataMesa(requisitousuarioModel))
.pipe(tap((requisitousuario) => console.log('Respuesta OK updmon_tbl_requisitousuario:', requisitousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_requisitousuario – Status:', err.status);
console.error('Error en updmon_tbl_requisitousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perRequisitousuario(requisitousuarioModel: RequisitousuarioModel): Observable<RequisitousuariosItemResponse> {
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/permon_tbl_requisitousuario/`,this.dataMesa(requisitousuarioModel))
.pipe(tap((requisitousuario) => console.log('Respuesta OK permon_tbl_requisitousuario:', requisitousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_requisitousuario – Status:', err.status);
console.error('Error en permon_tbl_requisitousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: RequisitousuarioModel): Omit < RequisitousuarioModel,
'fechasistema'
>& {
fechasistema: string;
} {const { 
fechasistema,
...rest } = model;
const fmt = (d: string | Date) =>this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
return {...rest,
fechasistema: fmt(fechasistema),
};}
//termina metodo
//realizar getJSON
getRequisitousuarioJSON(requisitousuarioModel: RequisitousuarioModel): Observable<RequisitousuarioModel> {
return this.http.post<RequisitousuariosItemResponse>(`${baseUrl}/getmon_tbl_requisitousuario/`,this.dataMesa(requisitousuarioModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new RequisitousuarioModel(), item[0]);
}),
tap((requisitousuario) => console.log('Respuesta OK getmon_tbl_requisitousuario:', requisitousuario)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_requisitousuario – Status:', err.status);
console.error('Error en getmon_tbl_requisitousuario – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getRequisitousuarioJSONPorId(id: number): Observable<RequisitousuarioModel> {
const requisitousuarioModel: RequisitousuarioModel = new RequisitousuarioModel();
requisitousuarioModel.idrequisitousuario = id;
return this.getRequisitousuarioJSON(requisitousuarioModel);
}
//termina getJSON
}
