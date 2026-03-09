export interface ReportesResponse {
count: number;
pages: number;
ReporteModels: ReporteModel[];
}
export interface ReporteModel
{
idreporte : number;
nombrereporte : string;
nombreformulario : string;
numerodeorden : number;
idsistema : number;
idreportepadre : number;
}