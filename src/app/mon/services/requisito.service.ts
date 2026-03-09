import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { RequisitosItemResponse } from '@mon/interfaces/requisito.interface';
import { RequisitoModel } from '@mon/models/requisito.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class RequisitoService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selRequisito(procedureParam: ProcedureParam) 
 : Observable<RequisitosItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<RequisitosItemResponse>(`${baseUrl}/selmon_tbl_requisito`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addRequisito(requisitoModel: RequisitoModel): Observable<RequisitosItemResponse> {
return this.http.post<RequisitosItemResponse>(`${baseUrl}/addmon_tbl_requisito/`,this.dataMesa(requisitoModel))
.pipe(tap((requisito) => console.log('Respuesta OK addmon_tbl_requisito:', requisito)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_requisito – Status:', err.status);
console.error('Error en addmon_tbl_requisito – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getRequisito(requisitoModel: RequisitoModel): Observable<RequisitosItemResponse> {
return this.http.post<RequisitosItemResponse>(`${baseUrl}/getmon_tbl_requisito/`,this.dataMesa(requisitoModel))
.pipe(tap((requisito) => console.log('Respuesta OK getmon_tbl_requisito:', requisito)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_requisito – Status:', err.status);
console.error('Error en getmon_tbl_requisito – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updRequisito(requisitoModel: RequisitoModel): Observable<RequisitosItemResponse> {
return this.http.post<RequisitosItemResponse>(`${baseUrl}/updmon_tbl_requisito/`,this.dataMesa(requisitoModel))
.pipe(tap((requisito) => console.log('Respuesta OK updmon_tbl_requisito:', requisito)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_requisito – Status:', err.status);
console.error('Error en updmon_tbl_requisito – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perRequisito(requisitoModel: RequisitoModel): Observable<RequisitosItemResponse> {
return this.http.post<RequisitosItemResponse>(`${baseUrl}/permon_tbl_requisito/`,this.dataMesa(requisitoModel))
.pipe(tap((requisito) => console.log('Respuesta OK permon_tbl_requisito:', requisito)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_requisito – Status:', err.status);
console.error('Error en permon_tbl_requisito – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: RequisitoModel): RequisitoModel
{ return model;}
//termina metodo
//realizar getJSON
getRequisitoJSON(requisitoModel: RequisitoModel): Observable<RequisitoModel> {
return this.http.post<RequisitosItemResponse>(`${baseUrl}/getmon_tbl_requisito/`,this.dataMesa(requisitoModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new RequisitoModel(), item[0]);
}),
tap((requisito) => console.log('Respuesta OK getmon_tbl_requisito:', requisito)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_requisito – Status:', err.status);
console.error('Error en getmon_tbl_requisito – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getRequisitoJSONPorId(id: number): Observable<RequisitoModel> {
const requisitoModel: RequisitoModel = new RequisitoModel();
requisitoModel.idrequisito = id;
return this.getRequisitoJSON(requisitoModel);
}
//termina getJSON
}
