import { SimulacrousuarioModel } from "@mon/models/simulacrousuario.model";
export interface SimulacrousuariosItemResponse {
mensaje: string;
info: {
item: ISimulacrousuario[]
};
}
export interface ISimulacrousuario extends SimulacrousuarioModel
{
}