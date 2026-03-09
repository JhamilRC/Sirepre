export interface UsuariosResponse {
count: number;
pages: number;
UsuarioModels: UsuarioModel[];
}
export interface UsuarioModel
{
idusuario : number;
idpersona : number;
nombreusuario : string;
clave : string;
salt : string;
pin : number;
idestadousuario : number;
idtipousuario : number;
estilo : string;
}