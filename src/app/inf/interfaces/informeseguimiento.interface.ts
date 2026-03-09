import { InformeseguimientoModel } from "@inf/models/informeseguimiento.model";
export interface InformeseguimientosItemResponse {
mensaje: string;
info: {
item: IInformeseguimiento[]
};
}
export interface IInformeseguimiento extends InformeseguimientoModel
{
    para:string;
    de:string;
}
