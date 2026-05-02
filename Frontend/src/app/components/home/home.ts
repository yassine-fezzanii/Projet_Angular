import { Component, inject, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { ProductService } from '../../services/product.service';
import { Category, Product } from '../../models/models';
import { NgFor, NgIf, AsyncPipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe, CurrencyPipe],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  
  categories: Category[] = [];
  products: Product[] = [];
  
  ngOnInit() {
    this.categoryService.getCategories().subscribe((cats: Category[]) => this.categories = cats);
    this.productService.getProducts().subscribe((prods: Product[]) => this.products = prods);
  }

  get totalStock() {
    return this.products.reduce((acc: number, p: Product) => acc + p.stock, 0);
  }

  get avgPrice() {
    return this.products.length ? this.products.reduce((acc, p) => acc + p.price, 0) / this.products.length : 0;
  }
}
