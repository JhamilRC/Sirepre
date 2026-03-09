import { MesatransmisionModel } from "@mon/models/mesatransmision.model";
export interface MesatransmisionsItemResponse {
mensaje: string;
info: {
item: IMesatransmision[]
};
}
export interface IMesatransmision extends MesatransmisionModel
{
}