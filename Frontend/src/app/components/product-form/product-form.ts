import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Category, Product } from '../../models/models';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './product-form.html'
})
export class ProductFormComponent implements OnInit {
  protected productService = inject(ProductService);
  protected categoryService = inject(CategoryService);
  protected router = inject(Router);
  private route = inject(ActivatedRoute);

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    brand: '',
    categoryId: 1
  };
  
  categories: Category[] = [];
  isEdit = false;

  ngOnInit() {
    this.categoryService.getCategories().subscribe((cats: Category[]) => this.categories = cats);
    
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.productService.getProduct(id).subscribe((p: Product) => this.product = p);
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.productService.updateProduct(this.product.id, this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.createProduct(this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}
