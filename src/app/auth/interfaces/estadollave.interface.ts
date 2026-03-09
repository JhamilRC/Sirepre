export interface EstadollavesResponse {
count: number;
pages: number;
EstadollaveModels: EstadollaveModel[];
}
export interface EstadollaveModel
{
idestadollave : number;
nombreestadollave : string;
detalle : string;
}