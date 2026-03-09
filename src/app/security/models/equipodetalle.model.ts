export class EquipodetalleModel
{
idequipodetalle : number;
idequipo : number;
descripcion : string;
fechaconsulta:Date = new Date();
respuesta : tinyint(1);
constructor() {
this.idequipodetalle = 0;
this.idequipo = 0;
this.descripcion = '';
this.respuesta = tinyint(1);
}}