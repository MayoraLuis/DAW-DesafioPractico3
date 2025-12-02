import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css']
})
export class ProductCardComponent {

  @Input() product!: Product;
  @Output() details = new EventEmitter<Product>();

  constructor(private cartService: CartService) {}

  onAddToCart() {
    
    this.cartService.addItem(this.product);
  }

  onShowDetails() {
    this.details.emit(this.product);
  }
}