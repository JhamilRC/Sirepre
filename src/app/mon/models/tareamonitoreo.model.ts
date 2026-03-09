export class TareamonitoreoModel
{
idtareamonitoreo : number;
nombretareamonitoreo : string;
fechainicio:Date = new Date();
fechafin:Date = new Date();
vigente : tinyint(1);
constructor() {
this.idtareamonitoreo = 0;
this.nombretareamonitoreo = '';
this.vigente = tinyint(1);
}}