export interface EstadorolusuariosResponse {
count: number;
pages: number;
EstadorolusuarioModels: EstadorolusuarioModel[];
}
export interface EstadorolusuarioModel
{
idestadorolusuario : number;
nombreestadorolusuario : string;
detalle : string;
}