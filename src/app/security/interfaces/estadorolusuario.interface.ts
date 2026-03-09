import { EstadorolusuarioModel } from "@seg/models/estadorolusuario.model";
export interface EstadorolusuariosItemResponse {
mensaje: string;
info: {
item: IEstadorolusuario[]
};
}
export interface IEstadorolusuario extends EstadorolusuarioModel
{
}