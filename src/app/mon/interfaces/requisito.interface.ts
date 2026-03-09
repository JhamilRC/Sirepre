import { RequisitoModel } from "@mon/models/requisito.model";
export interface RequisitosItemResponse {
mensaje: string;
info: {
item: IRequisito[]
};
}
export interface IRequisito extends RequisitoModel
{
}