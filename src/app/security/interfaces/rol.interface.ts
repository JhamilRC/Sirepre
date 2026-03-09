import { RolModel } from "@seg/models/rol.model";
export interface RolsItemResponse {
mensaje: string;
info: {
item: IRol[]
};
}
export interface IRol extends RolModel
{
  nombresistema : string;

}
