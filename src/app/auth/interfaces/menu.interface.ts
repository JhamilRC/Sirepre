export interface MenusResponse {
count: number;
pages: number;
MenuModels: MenuModel[];
}
export interface MenuModel
{
idmenu : number;
nombremenu : string;
nombreformulario : string;
numerodeorden : number;
idsistema : number;
idmenupadre : number;
}