export class InformeseguimientoModel
{
idinformeseguimiento : number;
idusuario : number;
idusuariodestino : number;
idusuarioorigen : number;
idtipoinforme : number;
referencia : string;
fechainicio:Date = new Date();
fechafinal:Date = new Date();
fechapresentacion:Date = new Date();
recomendaciones : string;
constructor() {
this.idinformeseguimiento = 0;
this.idusuario = 0;
this.idusuariodestino = 0;
this.idusuarioorigen = 0;
this.idtipoinforme = 0;
this.referencia = '';
this.recomendaciones = '';
}}