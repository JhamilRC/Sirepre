import { Clasificador_estadoModel } from "@seg/models/clasificador_estado.model";
export interface Clasificador_estadosItemResponse {
mensaje: string;
info: {
item: IClasificador_estado[]
};
}
export interface IClasificador_estado extends Clasificador_estadoModel
{
}