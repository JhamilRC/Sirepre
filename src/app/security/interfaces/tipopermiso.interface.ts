import { TipopermisoModel } from "@seg/models/tipopermiso.model";
export interface TipopermisosItemResponse {
mensaje: string;
info: {
item: ITipopermiso[]
};
}
export interface ITipopermiso extends TipopermisoModel
{
}