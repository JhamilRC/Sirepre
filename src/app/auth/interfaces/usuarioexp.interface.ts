export interface UsuarioexpsResponse {
count: number;
pages: number;
UsuarioexpModels: UsuarioexpModel[];
}
export interface UsuarioexpModel
{
idusuarioexp : number;
id : number;
login : string;
password : string;
fecha:Date = new Date();
nombre : string;
estado : string;
eliminado : string;
ubicacion_id : number;
refrigerio_ini : time;
refrigerio_fin : time;
tipo_cuenta : number;
idsistema : number;
}