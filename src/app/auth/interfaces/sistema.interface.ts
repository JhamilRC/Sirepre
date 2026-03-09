export interface SistemasResponse {
count: number;
pages: number;
SistemaModels: SistemaModel[];
}
export interface SistemaModel
{
idsistema : number;
nombresistema : string;
ipserver : string;
hostnameserver : string;
url : string;
imagen : string;
detalle : string;

}
