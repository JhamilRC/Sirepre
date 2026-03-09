import { TareamonitoreoModel } from "@mon/models/tareamonitoreo.model";
export interface TareamonitoreosItemResponse {
mensaje: string;
info: {
item: ITareamonitoreo[]
};
}
export interface ITareamonitoreo extends TareamonitoreoModel
{
}