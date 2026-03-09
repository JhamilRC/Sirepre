export class MesatransmisionModel
{
idmesatransmision : number;
codigo_mesa : number;
idusuario : number;
historial : number;
fechaevento:Date = new Date();
idestadomesatransmision : number;
original : number;
idcausalnotransmision : number;
nombrecausalnotransmision : string;
observaciones : string;
constructor() {
this.idmesatransmision = 0;
this.codigo_mesa = 0;
this.idusuario = 0;
this.historial = 0;
this.idestadomesatransmision = 0;
this.original = 0;
this.idcausalnotransmision = 0;
this.nombrecausalnotransmision = '';
this.observaciones = '';
}}