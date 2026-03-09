import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { MesasItemResponse } from '@mon/interfaces/mesa.interface';
import { MesaModel } from '@mon/models/mesa.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class MesaService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selMesa(procedureParam: ProcedureParam) 
 : Observable<MesasItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<MesasItemResponse>(`${baseUrl}/selmon_tbl_mesa`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addMesa(mesaModel: MesaModel): Observable<MesasItemResponse> {
return this.http.post<MesasItemResponse>(`${baseUrl}/addmon_tbl_mesa/`,this.dataMesa(mesaModel))
.pipe(tap((mesa) => console.log('Respuesta OK addmon_tbl_mesa:', mesa)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_mesa – Status:', err.status);
console.error('Error en addmon_tbl_mesa – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getMesa(mesaModel: MesaModel): Observable<MesasItemResponse> {
return this.http.post<MesasItemResponse>(`${baseUrl}/getmon_tbl_mesa/`,this.dataMesa(mesaModel))
.pipe(tap((mesa) => console.log('Respuesta OK getmon_tbl_mesa:', mesa)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_mesa – Status:', err.status);
console.error('Error en getmon_tbl_mesa – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updMesa(mesaModel: MesaModel): Observable<MesasItemResponse> {
return this.http.post<MesasItemResponse>(`${baseUrl}/updmon_tbl_mesa/`,this.dataMesa(mesaModel))
.pipe(tap((mesa) => console.log('Respuesta OK updmon_tbl_mesa:', mesa)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_mesa – Status:', err.status);
console.error('Error en updmon_tbl_mesa – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perMesa(mesaModel: MesaModel): Observable<MesasItemResponse> {
return this.http.post<MesasItemResponse>(`${baseUrl}/permon_tbl_mesa/`,this.dataMesa(mesaModel))
.pipe(tap((mesa) => console.log('Respuesta OK permon_tbl_mesa:', mesa)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_mesa – Status:', err.status);
console.error('Error en permon_tbl_mesa – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: MesaModel): MesaModel
{ return model;}
//termina metodo
//realizar getJSON
getMesaJSON(mesaModel: MesaModel): Observable<MesaModel> {
return this.http.post<MesasItemResponse>(`${baseUrl}/getmon_tbl_mesa/`,this.dataMesa(mesaModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new MesaModel(), item[0]);
}),
tap((mesa) => console.log('Respuesta OK getmon_tbl_mesa:', mesa)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_mesa – Status:', err.status);
console.error('Error en getmon_tbl_mesa – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getMesaJSONPorId(id: number): Observable<MesaModel> {
const mesaModel: MesaModel = new MesaModel();
mesaModel.idmesa = id;
return this.getMesaJSON(mesaModel);
}
//termina getJSON
}
