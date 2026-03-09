import { MesaModel } from "@mon/models/mesa.model";
export interface MesasItemResponse {
mensaje: string;
info: {
item: IMesa[]
};
}
export interface IMesa extends MesaModel
{
}