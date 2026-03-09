import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay,map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { MesatransmisionsItemResponse } from '@mon/interfaces/mesatransmision.interface';
import { MesatransmisionModel } from '@mon/models/mesatransmision.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({  providedIn: 'root'})
export class MesatransmisionService {
private http = inject(HttpClient);
private datePipe = inject(DatePipe);
//select
selMesatransmision(procedureParam: ProcedureParam) 
 : Observable<MesatransmisionsItemResponse>{
//const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
const body = {
idusuario: localStorage.getItem('parmid')||'',
llave: localStorage.getItem('parmtoken')||'',
pCampo0: procedureParam.pCampo0,pValor0: procedureParam.pValor0,pCampo1: procedureParam.pCampo1,pValor1: procedureParam.pValor1,pCampo2: procedureParam.pCampo2,pValor2: procedureParam.pValor2,pCampo3: procedureParam.pCampo3,pValor3: procedureParam.pValor3,
pCampo4: procedureParam.pCampo4,pValor4: procedureParam.pValor4,pCampo5: procedureParam.pCampo5,pValor5: procedureParam.pValor5,pCampo6: procedureParam.pCampo6,pValor6: procedureParam.pValor6,pCampo7: procedureParam.pCampo7,pValor7: procedureParam.pValor7
};
//realizar consulta
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/selmon_tbl_mesatransmision`,body)
.pipe(
//tap(resp => console.log('Respuesta OK:', resp)),
catchError((err: HttpErrorResponse) => {
console.error('Status:', err.status);
console.error('Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
 }));
}

//realizar add
addMesatransmision(mesatransmisionModel: MesatransmisionModel): Observable<MesatransmisionsItemResponse> {
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/addmon_tbl_mesatransmision/`,this.dataMesa(mesatransmisionModel))
.pipe(tap((mesatransmision) => console.log('Respuesta OK addmon_tbl_mesatransmision:', mesatransmision)),
catchError((err: HttpErrorResponse) => {
console.error('Error en addmon_tbl_mesatransmision – Status:', err.status);
console.error('Error en addmon_tbl_mesatransmision – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina add
//realizar get
getMesatransmision(mesatransmisionModel: MesatransmisionModel): Observable<MesatransmisionsItemResponse> {
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/getmon_tbl_mesatransmision/`,this.dataMesa(mesatransmisionModel))
.pipe(tap((mesatransmision) => console.log('Respuesta OK getmon_tbl_mesatransmision:', mesatransmision)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_mesatransmision – Status:', err.status);
console.error('Error en getmon_tbl_mesatransmision – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina get
//realizar upd
updMesatransmision(mesatransmisionModel: MesatransmisionModel): Observable<MesatransmisionsItemResponse> {
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/updmon_tbl_mesatransmision/`,this.dataMesa(mesatransmisionModel))
.pipe(tap((mesatransmision) => console.log('Respuesta OK updmon_tbl_mesatransmision:', mesatransmision)),
catchError((err: HttpErrorResponse) => {
console.error('Error en updmon_tbl_mesatransmision – Status:', err.status);
console.error('Error en updmon_tbl_mesatransmision – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina update
//personalizado
//realizar per
perMesatransmision(mesatransmisionModel: MesatransmisionModel): Observable<MesatransmisionsItemResponse> {
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/permon_tbl_mesatransmision/`,this.dataMesa(mesatransmisionModel))
.pipe(tap((mesatransmision) => console.log('Respuesta OK permon_tbl_mesatransmision:', mesatransmision)),
catchError((err: HttpErrorResponse) => {
console.error('Error en permon_tbl_mesatransmision – Status:', err.status);
console.error('Error en permon_tbl_mesatransmision – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina personalizado
//inicia metodo
dataMesa(model: MesatransmisionModel): Omit < MesatransmisionModel,
'fechaevento'
>& {
fechaevento: string;
} {const { 
fechaevento,
...rest } = model;
const fmt = (d: string | Date) =>this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
return {...rest,
fechaevento: fmt(fechaevento),
};}
//termina metodo
//realizar getJSON
getMesatransmisionJSON(mesatransmisionModel: MesatransmisionModel): Observable<MesatransmisionModel> {
return this.http.post<MesatransmisionsItemResponse>(`${baseUrl}/getmon_tbl_mesatransmision/`,this.dataMesa(mesatransmisionModel))
.pipe(
map(({ info: { item } }) => {if (!item.length) {throw new Error('No se encontró la " + NombreTablaC + "');}
return Object.assign(new MesatransmisionModel(), item[0]);
}),
tap((mesatransmision) => console.log('Respuesta OK getmon_tbl_mesatransmision:', mesatransmision)),
catchError((err: HttpErrorResponse) => {
console.error('Error en getmon_tbl_mesatransmision – Status:', err.status);
console.error('Error en getmon_tbl_mesatransmision – Payload:', err.error);
return throwError(() => new Error(err.error?.error || err.message));
})
);
}
//termina getJSON
//realizar getJSONPorId
getMesatransmisionJSONPorId(id: number): Observable<MesatransmisionModel> {
const mesatransmisionModel: MesatransmisionModel = new MesatransmisionModel();
mesatransmisionModel.idmesatransmision = id;
return this.getMesatransmisionJSON(mesatransmisionModel);
}
//termina getJSON
}
