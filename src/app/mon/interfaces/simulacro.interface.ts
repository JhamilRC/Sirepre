import { SimulacroModel } from "@mon/models/simulacro.model";
export interface SimulacrosItemResponse {
mensaje: string;
info: {
item: ISimulacro[]
};
}
export interface ISimulacro extends SimulacroModel
{
}