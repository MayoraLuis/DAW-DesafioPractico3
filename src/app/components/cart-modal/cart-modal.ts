import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-modal.html',
  styleUrls: ['./cart-modal.css']
})
export class CartModalComponent {

  @Output() close = new EventEmitter<void>();

  items: CartItem[] = [];
  total = 0;

  constructor(private cartService: CartService) {
    this.cartService.items$.subscribe(items => {
      this.items = items;
      this.total = this.cartService.getTotal();
    });
  }

  increase(item: CartItem) {
    this.cartService.increase(item);
  }

  decrease(item: CartItem) {
    this.cartService.decrease(item);
  }

  remove(item: CartItem) {
    this.cartService.remove(item);
  }

  clear() {
    if (!this.items.length) return;

    this.cartService.clear();

    Swal.fire({
      title: 'Carrito vacío',
      text: 'Se eliminaron todos los productos del carrito.',
      icon: 'info',
      timer: 1400,
      showConfirmButton: false,
      background: '#020617',
      color: '#e5e7eb'
    });
  }

  pagar() {
    if (!this.items.length) return;

    const totalCompra = this.total;

    this.cartService.clear();

    Swal.fire({
      title: 'Compra realizada',
      text: `Gracias por tu compra. Total: $${totalCompra.toFixed(2)}`,
      icon: 'success',
      confirmButtonText: 'Aceptar',
      background: '#020617',
      color: '#e5e7eb',
      confirmButtonColor: '#22c55e'
    }).then(() => {
      this.close.emit();
    });
  }

  onClose() {
    this.close.emit();
  }
}