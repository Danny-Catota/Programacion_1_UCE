import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, RouterLink, ProductoTarjeta],
  templateUrl: './productos.html'
})
export class Productos {
  private servicio = inject(ProductosService);
  private router = inject(Router);

  productos: Producto[] = [];
  filtro = '';
  categoriaSeleccionada = '';
  ordenAscendente = true;

  constructor() {
    this.recargar();
  }

  recargar(): void {
    this.servicio.listar().subscribe(lista => (this.productos = lista));
  }

  get categorias(): string[] {
    return [...new Set(this.productos.map(p => p.categoria))];
  }

  get visibles(): Producto[] {
    const texto = this.filtro.toLowerCase().trim();
    const filtrados = this.productos.filter(p => {
      const coincideNombre = p.nombre.toLowerCase().includes(texto);
      const coincideCategoria =
        this.categoriaSeleccionada === '' || p.categoria === this.categoriaSeleccionada;
      return coincideNombre && coincideCategoria;
    });
    return filtrados.sort((a, b) =>
      this.ordenAscendente ? a.precio - b.precio : b.precio - a.precio
    );
  }

  get valorTotal(): number {
    return this.productos.reduce((a, p) => a + p.precio * p.stock, 0);
  }

  get cantidadStockBajo(): number {
    return this.productos.filter(p => p.stock < 5).length;
  }

  cambiarOrden(): void {
    this.ordenAscendente = !this.ordenAscendente;
  }

  irEditar(id: number): void {
    this.router.navigate(['/productos/editar', id]);
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id).subscribe(() => this.recargar());
  }
}