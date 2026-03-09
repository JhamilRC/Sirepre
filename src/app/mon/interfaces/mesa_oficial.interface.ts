import { Mesa_oficialModel } from "@mon/models/mesa_oficial.model";
export interface Mesa_oficialsItemResponse {
mensaje: string;
info: {
item: IMesa_oficial[]
};
}
export interface IMesa_oficial extends Mesa_oficialModel
{
}