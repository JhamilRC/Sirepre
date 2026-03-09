export class UsuarioexpModel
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
constructor() {
this.idusuarioexp = 0;
this.id = 0;
this.login = '';
this.password = '';
this.nombre = '';
this.estado = '';
this.eliminado = '';
this.ubicacion_id = 0;
this.refrigerio_ini = time;
this.refrigerio_fin = time;
this.tipo_cuenta = 0;
this.idsistema = 0;
}}