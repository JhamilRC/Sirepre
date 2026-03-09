import { SimulacrousuariologModel } from "@mon/models/simulacrousuariolog.model";
export interface SimulacrousuariologsItemResponse {
mensaje: string;
info: {
item: ISimulacrousuariolog[]
};
}
export interface ISimulacrousuariolog extends SimulacrousuariologModel
{
}