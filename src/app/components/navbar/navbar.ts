import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {

  @Output() openCart = new EventEmitter<void>();

  totalAmount = 0;
  totalItems = 0;

  constructor(private cartService: CartService) {
    // Suscribirse a cambios del carrito
    this.cartService.items$.subscribe(() => {
      this.totalAmount = this.cartService.getTotal();
      this.totalItems = this.cartService.getCount();
    });
  }

  onOpenCart() {
    this.openCart.emit();
  }
}