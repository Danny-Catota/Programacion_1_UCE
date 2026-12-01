import { Injectable } from '@angular/core';
import { Producto, ProductoEntrada } from '../models/producto';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly clave = environment.storageKey;

  private iniciales: Producto[] = [
    { id: 1, nombre: 'Laptop', categoria: 'Computadoras', precio: 750, stock: 10 },
    { id: 2, nombre: 'Mouse', categoria: 'Perifericos', precio: 18, stock: 3 },
    { id: 3, nombre: 'Teclado', categoria: 'Perifericos', precio: 30, stock: 15 },
    { id: 4, nombre: 'Monitor', categoria: 'Computadoras', precio: 190, stock: 4 },
    { id: 5, nombre: 'Router', categoria: 'Redes', precio: 65, stock: 8 },
    { id: 6, nombre: 'PC Escritorio', categoria: 'Computadoras', precio: 620, stock: 6 },
    { id: 7, nombre: 'All-in-One', categoria: 'Computadoras', precio: 540, stock: 2 },
    { id: 8, nombre: 'Tablet', categoria: 'Computadoras', precio: 280, stock: 12 },
    { id: 9, nombre: 'Audífonos', categoria: 'Perifericos', precio: 45, stock: 9 },
    { id: 10, nombre: 'Webcam', categoria: 'Perifericos', precio: 35, stock: 4 },
    { id: 11, nombre: 'Micrófono', categoria: 'Perifericos', precio: 50, stock: 7 },
    { id: 12, nombre: 'Switch 8 puertos', categoria: 'Redes', precio: 40, stock: 11 },
    { id: 13, nombre: 'Cable UTP Cat6', categoria: 'Redes', precio: 12, stock: 25 },
    { id: 14, nombre: 'Repetidor WiFi', categoria: 'Redes', precio: 28, stock: 3 },
    { id: 15, nombre: 'Tarjeta de Red', categoria: 'Redes', precio: 22, stock: 14 }
  ];

  constructor() {
    if (localStorage.getItem(this.clave) === null) {
      this.guardar(this.iniciales);
    }
  }

  private guardar(productos: Producto[]): void {
    localStorage.setItem(this.clave, JSON.stringify(productos));
  }

  listar(): Producto[] {
    const texto = localStorage.getItem(this.clave);
    return texto ? (JSON.parse(texto) as Producto[]) : [];
  }

  buscar(id: number): Producto | undefined {
    return this.listar().find(p => p.id === id);
  }

  crear(datos: ProductoEntrada): Producto {
    const productos = this.listar();
    const id = Math.max(0, ...productos.map(p => p.id)) + 1;
    const nuevo: Producto = { id, ...datos };
    productos.push(nuevo);
    this.guardar(productos);
    return nuevo;
  }

  actualizar(id: number, datos: ProductoEntrada): boolean {
    const productos = this.listar();
    const posicion = productos.findIndex(p => p.id === id);
    if (posicion === -1) return false;
    productos[posicion] = { id, ...datos };
    this.guardar(productos);
    return true;
  }

  eliminar(id: number): boolean {
    const productos = this.listar();
    const restantes = productos.filter(p => p.id !== id);
    if (restantes.length === productos.length) return false;
    this.guardar(restantes);
    return true;
  }
}