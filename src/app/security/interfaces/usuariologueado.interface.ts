import { UsuariologueadoModel } from "@seg/models/usuariologueado.model";
export interface UsuariologueadosItemResponse {
mensaje: string;
info: {
item: IUsuariologueado[]
};
}
export interface IUsuariologueado extends UsuariologueadoModel
{
}