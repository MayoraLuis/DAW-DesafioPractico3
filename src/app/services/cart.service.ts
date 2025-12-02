import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';  

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private storageKey = 'techzone-cart';

  // Estado reactivo del carrito
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor() {
    // Cargar desde localStorage (solo en navegador)
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        try {
          const parsed: CartItem[] = JSON.parse(saved);
          this.itemsSubject.next(parsed);
        } catch {
          localStorage.removeItem(this.storageKey);
        }
      }
    }
  }

  private persist() {
    if (typeof window === 'undefined') return;
    const items = this.itemsSubject.value;
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  /** Agrega un producto al carrito (o aumenta su cantidad si ya existe) */
  addItem(product: Product, quantity: number = 1) {
    const items = [...this.itemsSubject.value];
    const idx = items.findIndex(i => i.id === product.id);

    if (idx >= 0) {
      items[idx] = {
        ...items[idx],
        quantity: items[idx].quantity + quantity
      };
    } else {
      const newItem: CartItem = {
        ...product,       
        quantity          
      };
      items.push(newItem);
    }

    this.itemsSubject.next(items);
    this.persist();
  }

  /** Aumentar en 1 la cantidad de un item (usado por el modal) */
  increase(item: CartItem) {
    this.addItem(item, 1);   // CartItem extiende Product, así que funciona
  }

  /** Disminuir en 1 la cantidad de un item (si llega a 0, se elimina) */
  decrease(item: CartItem) {
    const items = [...this.itemsSubject.value];
    const idx = items.findIndex(i => i.id === item.id);

    if (idx >= 0) {
      const newQty = items[idx].quantity - 1;
      if (newQty <= 0) {
        items.splice(idx, 1);
      } else {
        items[idx] = { ...items[idx], quantity: newQty };
      }
      this.itemsSubject.next(items);
      this.persist();
    }
  }

  /** Eliminar un item del carrito completamente */
  remove(item: CartItem) {
    const items = this.itemsSubject.value.filter(i => i.id !== item.id);
    this.itemsSubject.next(items);
    this.persist();
  }

  /** Vaciar carrito */
  clear() {
    this.itemsSubject.next([]);
    this.persist();
  }

  /** Obtener items actuales (sincrónico) */
  getItems(): CartItem[] {
    return this.itemsSubject.value;
  }

  /** Total a pagar */
  getTotal(): number {
    return this.itemsSubject.value
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /** Cantidad total de productos (sumando cantidades) */
  getCount(): number {
    return this.itemsSubject.value
      .reduce((sum, item) => sum + item.quantity, 0);
  }
}