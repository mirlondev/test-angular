import { Component } from '@angular/core';
import {ProductService} from '../product-service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})

export class Products {
  products:any;

  constructor(private  productService: ProductService) {
  }
  ngOnInit() {
   this.products= this.productService.getProducts();
  }
  handleDelete(product:any) {
    this.productService.deleteProduct(product);
  }
  handleAdd(product:any) {
    this.productService.addProduct(product);
  }


}
