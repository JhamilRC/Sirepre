import { InformeseguimientodetalleModel } from "@inf/models/informeseguimientodetalle.model";
export interface InformeseguimientodetallesItemResponse {
mensaje: string;
info: {
item: IInformeseguimientodetalle[]
};
}
export interface IInformeseguimientodetalle extends InformeseguimientodetalleModel
{
  nombreestado:string;
}
