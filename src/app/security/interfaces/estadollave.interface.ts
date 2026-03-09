import { EstadollaveModel } from "@seg/models/estadollave.model";
export interface EstadollavesItemResponse {
mensaje: string;
info: {
item: IEstadollave[]
};
}
export interface IEstadollave extends EstadollaveModel
{
}