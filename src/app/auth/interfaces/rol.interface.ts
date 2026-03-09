export interface RolsResponse {
count: number;
pages: number;
RolModels: RolModel[];
}
export interface RolModel
{
idrol : number;
nombrerol : string;
idsistema : number;
}