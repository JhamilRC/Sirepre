import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Mesa_oficialsItemResponse } from '@mon/interfaces/mesa_oficial.interface';
import { Mesa_oficialModel } from '@mon/models/mesa_oficial.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class Mesa_oficialService {
    private http = inject(HttpClient);
    private datePipe = inject(DatePipe);
    //select
    selMesa_oficial(procedureParam: ProcedureParam)
        : Observable<Mesa_oficialsItemResponse> {
        //const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
        const body = {
            idusuario: localStorage.getItem('parmid') || '',
            llave: localStorage.getItem('parmtoken') || '',
            pCampo0: procedureParam.pCampo0, pValor0: procedureParam.pValor0, pCampo1: procedureParam.pCampo1, pValor1: procedureParam.pValor1, pCampo2: procedureParam.pCampo2, pValor2: procedureParam.pValor2, pCampo3: procedureParam.pCampo3, pValor3: procedureParam.pValor3,
            pCampo4: procedureParam.pCampo4, pValor4: procedureParam.pValor4, pCampo5: procedureParam.pCampo5, pValor5: procedureParam.pValor5, pCampo6: procedureParam.pCampo6, pValor6: procedureParam.pValor6, pCampo7: procedureParam.pCampo7, pValor7: procedureParam.pValor7
        };
        //realizar consulta
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/selmon_tbl_mesa_oficial`, body)
            .pipe(
                //tap(resp => console.log('Respuesta OK:', resp)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Status:', err.status);
                    console.error('Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                }));
    }

    //realizar add
    addMesa_oficial(mesa_oficialModel: Mesa_oficialModel): Observable<Mesa_oficialsItemResponse> {
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/addmon_tbl_mesa_oficial/`, this.dataMesa(mesa_oficialModel))
            .pipe(tap((mesa_oficial) => console.log('Respuesta OK addmon_tbl_mesa_oficial:', mesa_oficial)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en addmon_tbl_mesa_oficial � Status:', err.status);
                    console.error('Error en addmon_tbl_mesa_oficial � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina add
    //realizar get
    getMesa_oficial(mesa_oficialModel: Mesa_oficialModel): Observable<Mesa_oficialsItemResponse> {
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/getmon_tbl_mesa_oficial/`, this.dataMesa(mesa_oficialModel))
            .pipe(tap((mesa_oficial) => console.log('Respuesta OK getmon_tbl_mesa_oficial:', mesa_oficial)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getmon_tbl_mesa_oficial � Status:', err.status);
                    console.error('Error en getmon_tbl_mesa_oficial � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina get
    //realizar upd
    updMesa_oficial(mesa_oficialModel: Mesa_oficialModel): Observable<Mesa_oficialsItemResponse> {
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/updmon_tbl_mesa_oficial/`, this.dataMesa(mesa_oficialModel))
            .pipe(tap((mesa_oficial) => console.log('Respuesta OK updmon_tbl_mesa_oficial:', mesa_oficial)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en updmon_tbl_mesa_oficial � Status:', err.status);
                    console.error('Error en updmon_tbl_mesa_oficial � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina update
    //personalizado
    //realizar per
    perMesa_oficial(mesa_oficialModel: Mesa_oficialModel): Observable<Mesa_oficialsItemResponse> {
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/permon_tbl_mesa_oficial/`, this.dataMesa(mesa_oficialModel))
            .pipe(tap((mesa_oficial) => console.log('Respuesta OK permon_tbl_mesa_oficial:', mesa_oficial)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en permon_tbl_mesa_oficial � Status:', err.status);
                    console.error('Error en permon_tbl_mesa_oficial � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina personalizado
    //inicia metodo
    dataMesa(model: Mesa_oficialModel): Mesa_oficialModel { return model; }
    //termina metodo
    //realizar getJSON
    getMesa_oficialJSON(mesa_oficialModel: Mesa_oficialModel): Observable<Mesa_oficialModel> {
        return this.http.post<Mesa_oficialsItemResponse>(`${baseUrl}/getmon_tbl_mesa_oficial/`, this.dataMesa(mesa_oficialModel))
            .pipe(
                map(({ info: { item } }) => {
                    if (!item.length) { throw new Error('No se encontr� la " + NombreTablaC + "'); }
                    return Object.assign(new Mesa_oficialModel(), item[0]);
                }),
                tap((mesa_oficial) => console.log('Respuesta OK getmon_tbl_mesa_oficial:', mesa_oficial)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getmon_tbl_mesa_oficial � Status:', err.status);
                    console.error('Error en getmon_tbl_mesa_oficial � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina getJSON
    //realizar getJSONPorId
    getMesa_oficialJSONPorId(id: number): Observable<Mesa_oficialModel> {
        const mesa_oficialModel: Mesa_oficialModel = new Mesa_oficialModel();
        mesa_oficialModel.idmesageografia = id;
        return this.getMesa_oficialJSON(mesa_oficialModel);
    }
    //termina getJSON
}
