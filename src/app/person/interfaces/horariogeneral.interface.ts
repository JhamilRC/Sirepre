import { HorariogeneralModel } from "@per/models/horariogeneral.model";
export interface HorariogeneralsItemResponse {
mensaje: string;
info: {
item: IHorariogeneral[]
};
}
export interface IHorariogeneral extends HorariogeneralModel
{
}