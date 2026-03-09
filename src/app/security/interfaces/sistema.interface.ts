import { SistemaModel } from "@seg/models/sistema.model";
export interface SistemasItemResponse {
mensaje: string;
info: {
item: ISistema[]
};
}
export interface ISistema extends SistemaModel
{
}