import { PermisoModel } from "@seg/models/permiso.model";
export interface PermisosItemResponse {
mensaje: string;
info: {
item: IPermiso[]
};
}
export interface IPermiso extends PermisoModel
{
}