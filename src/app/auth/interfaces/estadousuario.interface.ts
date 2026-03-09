export interface EstadousuariosResponse {
count: number;
pages: number;
EstadousuarioModels: EstadousuarioModel[];
}
export interface EstadousuarioModel
{
idestadousuario : number;
nombreestadousuario : string;
detalle : string;
}