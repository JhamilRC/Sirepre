import { MarcasbssModel } from "@per/models/marcasbss.model";
export interface MarcasbsssItemResponse {
mensaje: string;
info: {
item: IMarcasbss[]
};
}
export interface IMarcasbss extends MarcasbssModel
{
}