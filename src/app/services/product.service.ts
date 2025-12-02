import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getGamerProducts(): Observable<Product[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((products: any[]): Product[] =>
        products.map((p: any): Product => {
          const gamerCat = this.detectGamerCategory(p);
          const typeCat = this.detectTypeCategory(p);

          return {
            id: p.id,
            title: p.title,
            price: p.price,
            description: p.description,
            image: p.image,
            originalCategory: p.category,
            gamerCategory: gamerCat,
            typeCategory: typeCat
          };
        })
      )
    );
  }

  private detectGamerCategory(p: any): string {
    const text = (p.title + ' ' + p.description).toLowerCase();

    if (text.includes('hard') || text.includes('ssd') || text.includes('hdd')) {
      return 'Almacenamiento SSD / HDD';
    }
    if (text.includes('monitor') || text.includes('screen')) {
      return 'Monitores gamer';
    }
    if (text.includes('card') || text.includes('graphics') || text.includes('gpu')) {
      return 'Tarjetas gráficas';
    }
    if (
      text.includes('keyboard') ||
      text.includes('mouse') ||
      text.includes('headset')
    ) {
      return 'Periféricos gamer';
    }

    return 'Accesorios gamer';
  }

  private detectTypeCategory(p: any): string {
    switch (p.category) {
      case 'electronics':
        return 'Electrónica';
      case 'jewelery':
        return 'Joyería';
      case "men's clothing":
        return 'Ropa de hombre';
      case "women's clothing":
        return 'Ropa de mujer';
      default:
        return 'Otros';
    }
  }
}