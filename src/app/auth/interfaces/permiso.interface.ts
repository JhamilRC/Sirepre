export interface PermisosResponse {
count: number;
pages: number;
PermisoModels: PermisoModel[];
}
export interface PermisoModel
{
idpermiso : number;
nombrepermiso : string;
idtipopermiso : number;
idmenu : number;
idrol : number;
}