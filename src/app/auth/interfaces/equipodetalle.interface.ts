export interface EquipodetallesResponse {
count: number;
pages: number;
EquipodetalleModels: EquipodetalleModel[];
}
export interface EquipodetalleModel
{
idequipodetalle : number;
idequipo : number;
descripcion : string;
fechaconsulta:Date = new Date();
respuesta : tinyint(1);
}