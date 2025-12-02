import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../product-card/product-card';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];

  selectedCategory = '';
  searchText = '';

  selectedProduct: Product | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.productService.getGamerProducts().subscribe({
      next: (prods: Product[]) => {
        console.log('Productos recibidos:', prods.length); 
        this.products = prods;

        this.categories = [
          ...new Set(prods.map(p => p.typeCategory))
        ];

        this.selectedCategory = '';  // “Todas”
        this.searchText = '';

        // AQUÍ se llenan los productos que se pintan en pantalla
        this.applyFilters();
      },
      error: (err: unknown) => console.error('Error al cargar productos', err)
    });
  }

  applyFilters() {
    let result: Product[] = [...this.products];

    if (this.selectedCategory) {
      result = result.filter(p => p.typeCategory === this.selectedCategory);
    }

    if (this.searchText) {
      const txt = this.searchText.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(txt)
      );
    }

    this.filteredProducts = result;
  }

  onShowDetails(product: Product) {
    this.selectedProduct = product;
  }

  closeDetails() {
    this.selectedProduct = null;
  }

  addSelectedToCart() {
    if (!this.selectedProduct) return;
    this.cartService.addItem(this.selectedProduct);
    this.closeDetails();
  }
}