import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Drive_mesa_operador_detalesItemResponse } from '@mon/interfaces/drive_mesa_operador_detale.interface';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class Drive_mesa_operador_detaleService {
    private http = inject(HttpClient);
    private datePipe = inject(DatePipe);
    //select
    selDrive_mesa_operador_detale(procedureParam: ProcedureParam)
        : Observable<Drive_mesa_operador_detalesItemResponse> {
        //const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
        const body = {
            idusuario: localStorage.getItem('parmid') || '',
            llave: localStorage.getItem('parmtoken') || '',
            pCampo0: procedureParam.pCampo0, pValor0: procedureParam.pValor0, pCampo1: procedureParam.pCampo1, pValor1: procedureParam.pValor1, pCampo2: procedureParam.pCampo2, pValor2: procedureParam.pValor2, pCampo3: procedureParam.pCampo3, pValor3: procedureParam.pValor3,
            pCampo4: procedureParam.pCampo4, pValor4: procedureParam.pValor4, pCampo5: procedureParam.pCampo5, pValor5: procedureParam.pValor5, pCampo6: procedureParam.pCampo6, pValor6: procedureParam.pValor6, pCampo7: procedureParam.pCampo7, pValor7: procedureParam.pValor7
        };
        //realizar consulta
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/selmon_tbl_drive_mesa_operador_detale`, body)
            .pipe(
                //tap(resp => console.log('Respuesta OK:', resp)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Status:', err.status);
                    console.error('Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                }));
    }

    //realizar add
    addDrive_mesa_operador_detale(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel): Observable<Drive_mesa_operador_detalesItemResponse> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/addmon_tbl_drive_mesa_operador_detale/`, this.dataMesa(drive_mesa_operador_detaleModel))
            .pipe(tap((drive_mesa_operador_detale) => console.log('Respuesta OK addmon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en addmon_tbl_drive_mesa_operador_detale � Status:', err.status);
                    console.error('Error en addmon_tbl_drive_mesa_operador_detale � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina add
    //realizar get
    getDrive_mesa_operador_detale(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel): Observable<Drive_mesa_operador_detalesItemResponse> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/getmon_tbl_drive_mesa_operador_detale/`, this.dataMesa(drive_mesa_operador_detaleModel))
            .pipe(tap((drive_mesa_operador_detale) => console.log('Respuesta OK getmon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getmon_tbl_drive_mesa_operador_detale � Status:', err.status);
                    console.error('Error en getmon_tbl_drive_mesa_operador_detale � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina get
    //realizar upd
    updDrive_mesa_operador_detale(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel): Observable<Drive_mesa_operador_detalesItemResponse> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/updmon_tbl_drive_mesa_operador_detale/`, this.dataMesa(drive_mesa_operador_detaleModel))
            .pipe(tap((drive_mesa_operador_detale) => console.log('Respuesta OK updmon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en updmon_tbl_drive_mesa_operador_detale � Status:', err.status);
                    console.error('Error en updmon_tbl_drive_mesa_operador_detale � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina update
    //personalizado
    //realizar per
    perDrive_mesa_operador_detale(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel): Observable<Drive_mesa_operador_detalesItemResponse> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/permon_tbl_drive_mesa_operador_detale/`, this.dataMesa(drive_mesa_operador_detaleModel))
            .pipe(tap((drive_mesa_operador_detale) => console.log('Respuesta OK permon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en permon_tbl_drive_mesa_operador_detale � Status:', err.status);
                    console.error('Error en permon_tbl_drive_mesa_operador_detale � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina personalizado
    //inicia metodo
    dataMesa(model: Drive_mesa_operador_detaleModel): Drive_mesa_operador_detaleModel { return model; }
    //termina metodo
    //realizar getJSON
    getDrive_mesa_operador_detaleJSON(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel): Observable<Drive_mesa_operador_detaleModel> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/getmon_tbl_drive_mesa_operador_detale/`, this.dataMesa(drive_mesa_operador_detaleModel))
            .pipe(
                map(({ info: { item } }) => {
                    if (!item.length) { throw new Error('No se encontr� la " + NombreTablaC + "'); }
                    return Object.assign(new Drive_mesa_operador_detaleModel(), item[0]);
                }),
                tap((drive_mesa_operador_detale) => console.log('Respuesta OK getmon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getmon_tbl_drive_mesa_operador_detale � Status:', err.status);
                    console.error('Error en getmon_tbl_drive_mesa_operador_detale � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina getJSON
    //realizar getJSONPorId
    getDrive_mesa_operador_detaleJSONPorId(id: number): Observable<Drive_mesa_operador_detaleModel> {
        const drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
        drive_mesa_operador_detaleModel.iddrive_mesa_operador_detale = id;
        return this.getDrive_mesa_operador_detaleJSON(drive_mesa_operador_detaleModel);
    }
    //termina getJSON
    //realizar getJSON
    papDrive_mesa_operador_detale(drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel, t: string, p: string): Observable<any[]> {
        return this.http.post<Drive_mesa_operador_detalesItemResponse>(`${baseUrl}/papmon_tbl_drive_mesa_operador_detale/`,
            { ...this.dataMesa(drive_mesa_operador_detaleModel),tipo:t,procedure:p}
        )
            .pipe(
                map(({ info: { item } }) => {
                    // Validamos que venga un array con al menos un elemento
                    if (!Array.isArray(item) || item.length === 0) {
                        throw new Error(`No se encontró la tabla ${p}`);
                    }
                    // Aquí mapeamos cada objeto JSON a una nueva instancia de tu modelo
                    return item.map(obj => obj
                        //Object.assign(new Drive_mesa_operador_detaleModel(), obj)
                    );
                }),
                tap((drive_mesa_operador_detale) => console.log('Respuesta OK papmon_tbl_drive_mesa_operador_detale:', drive_mesa_operador_detale)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en papmon_tbl_drive_mesa_operador_detale   Status:', err.status);
                    console.error('Error en papmon_tbl_drive_mesa_operador_detale   Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina getJSON
}
