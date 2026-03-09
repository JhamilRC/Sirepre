import { Usuario_Seguridad_Usuario_ExpModel } from "@seg/models/usuario_seguridad_usuario_exp.model";
export interface Usuario_Seguridad_Usuario_ExpsItemResponse {
mensaje: string;
info: {
item: IUsuario_Seguridad_Usuario_Exp[]
};
}
export interface IUsuario_Seguridad_Usuario_Exp extends Usuario_Seguridad_Usuario_ExpModel
{
}