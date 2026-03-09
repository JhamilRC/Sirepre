export class RequisitoModel
{
idrequisito : number;
nombrerequisito : string;
obligatorio : number;
esvisible : number;
marcado : boolean;
orden : number;
constructor() {
this.idrequisito = 0;
this.nombrerequisito = '';
this.obligatorio = 0;
this.esvisible = 0;
this.marcado = false;
this.orden = 0;
}}