export class RolusuarioModel
{
idrolusuario : number;
idrol : number;
idusuario : number;
idestadorolusuario : number;
idtiporolusuario : number;
idusuariocreacion : number;
// fechabaja:Date = new Date();esta lina no da con las fecha
fechabaja: Date | null;
constructor() {
this.idrolusuario = 0;
this.idrol = 0;
this.idusuario = 0;
this.idestadorolusuario = 0;
this.idtiporolusuario = 0;
this.idusuariocreacion = 0;
this.fechabaja = null;  // aquí permitimos null para evitar errores
}}
