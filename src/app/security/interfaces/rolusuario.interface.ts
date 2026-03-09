import { RolusuarioModel } from "@seg/models/rolusuario.model";
export interface RolusuariosItemResponse {
mensaje: string;
info: {
item: IRolusuario[]
};
}
export interface IRolusuario extends RolusuarioModel
{
}
