import { EstadousuarioModel } from "@seg/models/estadousuario.model";
export interface EstadousuariosItemResponse {
mensaje: string;
info: {
item: IEstadousuario[]
};
}
export interface IEstadousuario extends EstadousuarioModel
{
}