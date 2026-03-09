export class UsuariologueadoModel
{
idusuariologueado : number;
idusuario : number;
idrolusuario : number;
llave : string;
idestadollave : number;
fecha:Date = new Date();
direccionip : string;
direccionhost : string;
direcciondest : string;
constructor() {
this.idusuariologueado = 0;
this.idusuario = 0;
this.idrolusuario = 0;
this.llave = '';
this.idestadollave = 0;
this.direccionip = '';
this.direccionhost = '';
this.direcciondest = '';
}}