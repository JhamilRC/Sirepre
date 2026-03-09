import { ReporteModel } from "@seg/models/reporte.model";
export interface ReportesItemResponse {
mensaje: string;
info: {
item: IReporte[]
};
}
export interface IReporte extends ReporteModel
{
}