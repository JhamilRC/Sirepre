import { EquipodetalleModel } from "@seg/models/equipodetalle.model";
export interface EquipodetallesItemResponse {
mensaje: string;
info: {
item: IEquipodetalle[]
};
}
export interface IEquipodetalle extends EquipodetalleModel
{
}