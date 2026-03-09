import { UsuarioexpModel } from "@seg/models/usuarioexp.model";
export interface UsuarioexpsItemResponse {
mensaje: string;
info: {
item: IUsuarioexp[]
};
}
export interface IUsuarioexp extends UsuarioexpModel
{
}