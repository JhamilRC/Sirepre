export interface Usuario_Seguridad_Usuario_ExpsResponse {
count: number;
pages: number;
Usuario_Seguridad_Usuario_ExpModels: Usuario_Seguridad_Usuario_ExpModel[];
}
export interface Usuario_Seguridad_Usuario_ExpModel
{
idusuarioseguridadusuarioexp : number;
idusuarioseguridad : number;
idusuarioexp : number;
relacion : tinyint(1);
detalle : string;
}