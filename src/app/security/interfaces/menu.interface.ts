import { MenuModel } from "@seg/models/menu.model";
export interface MenusItemResponse {
mensaje: string;
info: {
item: IMenu[]
};
}
export interface IMenu extends MenuModel
{
}