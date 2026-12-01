export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}
export type ProductoEntrada = Omit<Producto, 'id'>;