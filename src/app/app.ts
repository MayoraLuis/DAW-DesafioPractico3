import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar';
import { ProductListComponent } from './components/product-list/product-list';
import { CartModalComponent } from './components/cart-modal/cart-modal';
import { HeroComponent } from './components/hero/hero';
import { FooterComponent } from './components/footer/footer';
import { SliderComponent } from './components/slider/slider';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    SliderComponent,         
    ProductListComponent,
    CartModalComponent,
    FooterComponent
  ],
  template: `
    <app-navbar (openCart)="onOpenCart()"></app-navbar>

    <app-hero></app-hero>

    <app-slider></app-slider>  

    <app-product-list></app-product-list>

    <app-cart-modal
      *ngIf="cartVisible"
      (close)="onCloseCart()">
    </app-cart-modal>

    <app-footer></app-footer>
  `
})
export class App {
  cartVisible = false;

  onOpenCart() {
    this.cartVisible = true;
  }

  onCloseCart() {
    this.cartVisible = false;
  }
}