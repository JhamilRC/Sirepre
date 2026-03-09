import { PersonaModel } from "@per/models/persona.model";
export interface PersonasItemResponse {
mensaje: string;
info: {
item: IPersona[]
};
}
export interface IPersona extends PersonaModel
{
}