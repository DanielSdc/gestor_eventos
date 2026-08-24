export interface Evento {
    id: number;
    titulo: string;
    descripcion?: string;
    fecha: string;
    ubicacion: string;
    precio: number;
    publicado: boolean;
    organizador_id: number;
}