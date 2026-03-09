import { Drive_mesa_operador_detaleModel } from "@mon/models/drive_mesa_operador_detale.model";
export interface Drive_mesa_operador_detalesItemResponse {
mensaje: string;
info: {
item: IDrive_mesa_operador_detale[]
};
}
export interface IDrive_mesa_operador_detale extends Drive_mesa_operador_detaleModel
{
}