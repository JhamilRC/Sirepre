import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { InformeseguimientosItemResponse } from '@inf/interfaces/informeseguimiento.interface';
import { InformeseguimientoModel } from '@inf/models/informeseguimiento.model';
import { DatePipe } from '@angular/common';
const baseUrl = environment.baseUrl;
@Injectable({ providedIn: 'root' })
export class InformeseguimientoService {
    private http = inject(HttpClient);
    private datePipe = inject(DatePipe);
    //select
    selInformeseguimiento(procedureParam: ProcedureParam)
        : Observable<InformeseguimientosItemResponse> {
        //const headers = new HttpHeaders({Authorization: `Bearer ${token}`,'Content-Type': 'application/json'});
        const body = {
            idusuario: localStorage.getItem('parmid') || '',
            llave: localStorage.getItem('parmtoken') || '',
            pCampo0: procedureParam.pCampo0, pValor0: procedureParam.pValor0, pCampo1: procedureParam.pCampo1, pValor1: procedureParam.pValor1, pCampo2: procedureParam.pCampo2, pValor2: procedureParam.pValor2, pCampo3: procedureParam.pCampo3, pValor3: procedureParam.pValor3,
            pCampo4: procedureParam.pCampo4, pValor4: procedureParam.pValor4, pCampo5: procedureParam.pCampo5, pValor5: procedureParam.pValor5, pCampo6: procedureParam.pCampo6, pValor6: procedureParam.pValor6, pCampo7: procedureParam.pCampo7, pValor7: procedureParam.pValor7
        };
        //realizar consulta
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/selinf_tbl_informeseguimiento`, body)
            .pipe(
                //tap(resp => console.log('Respuesta OK:', resp)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Status:', err.status);
                    console.error('Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                }));
    }

    //realizar add
    addInformeseguimiento(informeseguimientoModel: InformeseguimientoModel): Observable<InformeseguimientosItemResponse> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/addinf_tbl_informeseguimiento/`, this.dataMesa(informeseguimientoModel))
            .pipe(tap((informeseguimiento) => console.log('Respuesta OK addinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en addinf_tbl_informeseguimiento � Status:', err.status);
                    console.error('Error en addinf_tbl_informeseguimiento � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina add
    //realizar get
    getInformeseguimiento(informeseguimientoModel: InformeseguimientoModel): Observable<InformeseguimientosItemResponse> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/getinf_tbl_informeseguimiento/`, this.dataMesa(informeseguimientoModel))
            .pipe(tap((informeseguimiento) => console.log('Respuesta OK getinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getinf_tbl_informeseguimiento � Status:', err.status);
                    console.error('Error en getinf_tbl_informeseguimiento � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina get
    //realizar upd
    updInformeseguimiento(informeseguimientoModel: InformeseguimientoModel): Observable<InformeseguimientosItemResponse> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/updinf_tbl_informeseguimiento/`, this.dataMesa(informeseguimientoModel))
            .pipe(tap((informeseguimiento) => console.log('Respuesta OK updinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en updinf_tbl_informeseguimiento � Status:', err.status);
                    console.error('Error en updinf_tbl_informeseguimiento � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina update
    //personalizado
    //realizar per
    perInformeseguimiento(informeseguimientoModel: InformeseguimientoModel): Observable<InformeseguimientosItemResponse> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/perinf_tbl_informeseguimiento/`, this.dataMesa(informeseguimientoModel))
            .pipe(tap((informeseguimiento) => console.log('Respuesta OK perinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en perinf_tbl_informeseguimiento � Status:', err.status);
                    console.error('Error en perinf_tbl_informeseguimiento � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina personalizado
    //inicia metodo
    dataMesa(model: InformeseguimientoModel): Omit<InformeseguimientoModel,
        'fechainicio'
        | 'fechafinal'
        | 'fechapresentacion'
    > & {
        fechainicio: string;
        fechafinal: string;
        fechapresentacion: string;
    } {
        const {
            fechainicio,
            fechafinal,
            fechapresentacion,
            ...rest } = model;
        const fmt = (d: string | Date) => this.datePipe.transform(new Date(d), 'yyyy-MM-dd HH:mm:ss') || '';
        return {
            ...rest,
            fechainicio: fmt(fechainicio),
            fechafinal: fmt(fechafinal),
            fechapresentacion: fmt(fechapresentacion),
        };
    }
    //termina metodo
    //realizar getJSON
    getInformeseguimientoJSON(informeseguimientoModel: InformeseguimientoModel): Observable<InformeseguimientoModel> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/getinf_tbl_informeseguimiento/`, this.dataMesa(informeseguimientoModel))
            .pipe(
                map(({ info: { item } }) => {
                    if (!item.length) { throw new Error('No se encontr� la " + NombreTablaC + "'); }
                    return Object.assign(new InformeseguimientoModel(), item[0]);
                }),
                tap((informeseguimiento) => console.log('Respuesta OK getinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en getinf_tbl_informeseguimiento � Status:', err.status);
                    console.error('Error en getinf_tbl_informeseguimiento � Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
    //termina getJSON
    //realizar getJSONPorId
    getInformeseguimientoJSONPorId(id: number): Observable<InformeseguimientoModel> {
        const informeseguimientoModel: InformeseguimientoModel = new InformeseguimientoModel();
        informeseguimientoModel.idinformeseguimiento = id;
        return this.getInformeseguimientoJSON(informeseguimientoModel);
    }
    //termina getJSON
    //realizar getJSON
    papInformeseguimiento(informeseguimientoModel: InformeseguimientoModel, t: string, p: string): Observable<any[]> {
        return this.http.post<InformeseguimientosItemResponse>(`${baseUrl}/papinf_tbl_informeseguimiento/`,
            { ...this.dataMesa(informeseguimientoModel), tipo: t, procedure: p }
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
                tap((informeseguimiento) => console.log('Respuesta OK papinf_tbl_informeseguimiento:', informeseguimiento)),
                catchError((err: HttpErrorResponse) => {
                    console.error('Error en papinf_tbl_informeseguimiento   Status:', err.status);
                    console.error('Error en papinf_tbl_informeseguimiento   Payload:', err.error);
                    return throwError(() => new Error(err.error?.error || err.message));
                })
            );
    }
}
