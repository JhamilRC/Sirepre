export interface UsuariologueadosResponse {
count: number;
pages: number;
UsuariologueadoModels: UsuariologueadoModel[];
}
export interface UsuariologueadoModel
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
}