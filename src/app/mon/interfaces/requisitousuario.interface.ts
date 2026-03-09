import { RequisitousuarioModel } from "@mon/models/requisitousuario.model";
export interface RequisitousuariosItemResponse {
mensaje: string;
info: {
item: IRequisitousuario[]
};
}
export interface IRequisitousuario extends RequisitousuarioModel
{
    nombrerequisito:string;
    orden:number;
}