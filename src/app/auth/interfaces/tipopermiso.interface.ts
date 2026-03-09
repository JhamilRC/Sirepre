export interface TipopermisosResponse {
count: number;
pages: number;
TipopermisoModels: TipopermisoModel[];
}
export interface TipopermisoModel
{
idtipopermiso : number;
nombretipopermiso : string;
detalletipopermiso : string;
}