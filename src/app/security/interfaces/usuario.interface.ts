import { UsuarioModel } from "@seg/models/usuario.model";
export interface UsuariosItemResponse {
mensaje: string;
info: {
item: IUsuario[]
};
}
export interface IUsuario extends UsuarioModel
{
}